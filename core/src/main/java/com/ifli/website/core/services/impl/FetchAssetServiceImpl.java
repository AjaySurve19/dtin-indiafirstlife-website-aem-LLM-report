package com.ifli.website.core.services.impl;


import com.day.cq.dam.api.Asset;
import com.day.cq.dam.api.DamConstants;
import com.day.crx.JcrConstants;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.ifli.website.core.services.FetchAssetService;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.jcr.resource.api.JcrResourceConstants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

@Component(service = FetchAssetService.class, immediate = true)
public class FetchAssetServiceImpl implements FetchAssetService {
	@Reference
	ResourceHelper resourceHelper;
	transient Logger logger = LoggerFactory.getLogger(this.getClass());
	@Override
	public JsonArray getAssetsDetails(Resource resource, JsonArray jsonArray, int iteration) {
		//if(iteration<=2) {
		ResourceResolver resourceResolver=null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			Iterable<Resource> children = resource.getChildren();
			for (Resource child : children) {
				if (child.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER) || child.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER) || child.getResourceType().equals(JcrConstants.NT_FOLDER)) {
					jsonArray = getAssetsDetails(child, jsonArray, iteration + 1);
				}
				Asset asset = child.adaptTo(Asset.class);
				if(Objects.nonNull(asset) && Objects.nonNull(asset.getMimeType()) && asset.getMimeType().equalsIgnoreCase("application/pdf")){
					JsonObject innerObject = new JsonObject();

					innerObject.addProperty("currentfolder_name",child.getParent().getName());
					innerObject.addProperty("parent_folder_name",child.getParent().getParent().getName());
					innerObject.addProperty("file_name",asset.getName());
					innerObject.addProperty("FolderPath",asset.getPath().replace("/"+asset.getName(),""));
					innerObject.addProperty("url",asset.getPath());

					Node assetNode=resourceResolver.getResource(asset.getPath().toString()+"/jcr:content/metadata").adaptTo(Node.class);
					PropertyIterator propertyIterator = assetNode.getProperties();
					while (propertyIterator.hasNext()) {
						Property property = propertyIterator.nextProperty();
						if((!property.getName().contains("dam:")) && (!property.getName().equals(JcrConstants.JCR_PRIMARYTYPE)) && (!property.getName().contains("xmp")) && (!property.getName().equals("pdf:Producer")) && (!property.getName().equals(DamConstants.DC_TITLE)))
						{
							if(!property.isMultiple()){
							innerObject.addProperty(property.getName(),property.getValue().getString());
							}
						}
					}
					jsonArray.add(innerObject);
				}
			}
		} catch (RepositoryException | LoginException e) {
			logger.error("Exception"+e.getMessage());
		}finally {
			if(resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}

		}

		return jsonArray;
	}
}

