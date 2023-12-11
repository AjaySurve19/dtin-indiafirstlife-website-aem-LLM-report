package com.ifli.website.core.services.impl;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.FragmentTemplate;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.ifli.website.core.services.ContentFragmentReaderService;
import org.apache.sling.api.resource.Resource;
import org.osgi.service.component.annotations.Component;

import java.util.*;
@Component(service = ContentFragmentReaderService.class, immediate = true)
public class ContentFragmentReaderServiceImpl implements ContentFragmentReaderService {

	@Override
	public Map<String, Object> getAdaptedFragment(Resource resource,Map<String, Object> stringObjectMap){
		Iterable<Resource> children = resource.getChildren();
		for (Resource child : children) {
			if (child.getResourceType().equals("dam:Asset")) {
				ContentFragment contentFragment = child.adaptTo(ContentFragment.class);
				stringObjectMap.put(contentFragment.getName(),contentFragment);
			} else if (child.getResourceType().equals("sling:Folder") || child.getResourceType().equals("sling:OrderedFolder") || child.getResourceType().equals("nt:folder")) {
				Map<String, Object> adaptedFragment = getAdaptedFragment(child, new HashMap<>());
				if(adaptedFragment.size()>0) stringObjectMap.put(child.getName(),adaptedFragment);
			}
		}
		return stringObjectMap;
	}

	@Override
	public Map<String, Object> getFragmentData(Resource resource, Map<String, Object> map,int iterationCount) {
		if(resource.getResourceType().equals("dam:Asset")) {
			ContentFragment contentFragment = resource.adaptTo(ContentFragment.class);
			return getData(resource, contentFragment);
		}else if (resource.getResourceType().equals("sling:Folder") || resource.getResourceType().equals("sling:OrderedFolder") || resource.getResourceType().equals("nt:folder")){
			for (Resource child : resource.getChildren()) {
				if(child.getResourceType().equals("dam:Asset")){
					ContentFragment contentFragment = child.adaptTo(ContentFragment.class);
					map.put(child.getName(),getData(child,contentFragment));
				}else if (iterationCount == 1 && (child.getResourceType().equals("sling:Folder") || child.getResourceType().equals("sling:OrderedFolder") || child.getResourceType().equals("nt:folder"))){
					map.put(child.getName(),getFragmentData(child,new HashMap<>(),iterationCount+1));
				}
			}
		}
		return map;
	}

	@Override
	public List<Map> getFragmentDataList(Resource resource, List<Map> list, int iterationCount) {
		if(resource.getResourceType().equals("dam:Asset")) {
			ContentFragment contentFragment = resource.adaptTo(ContentFragment.class);
			list.add(getData(resource, contentFragment));
			return list;
		}else if (resource.getResourceType().equals("sling:Folder") || resource.getResourceType().equals("sling:OrderedFolder") || resource.getResourceType().equals("nt:folder")){
			for (Resource child : resource.getChildren()) {
				if(child.getResourceType().equals("dam:Asset")){
					ContentFragment contentFragment = child.adaptTo(ContentFragment.class);
					list.add(getData(child,contentFragment));
				}else if (iterationCount == 1 && (child.getResourceType().equals("sling:Folder") || child.getResourceType().equals("sling:OrderedFolder") || child.getResourceType().equals("nt:folder"))){
					getFragmentDataList(child,list,iterationCount+1);
				}
			}
		}
		return list;
	}
	public Map<String,Object> getData(Resource resource,ContentFragment contentFragment){
		Iterator<ContentElement> elements = contentFragment.getElements();
		Map<String,Object> dataMapping = new HashMap<>();
		while(elements.hasNext()){
			ContentElement contentElement = elements.next();
			FragmentTemplate fragmentTemplate = contentFragment.getTemplate();
			String elementType = fragmentTemplate.getForElement(contentElement).getDataType().getTypeString();
			if(!elementType.equals("content-fragment")) {
				dataMapping.put(contentElement.getName(),contentElement.getContent());
			}
			else{
				Resource referenceResource = resource.getResourceResolver().getResource(contentElement.getContent());
				if(Objects.nonNull(referenceResource)) {
					dataMapping.put(contentElement.getName(), getData(resource, Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
				}
			}
		}
		return dataMapping;
	}

	@Override
	public JsonObject getFragmentData(Resource resource, JsonObject jsonObject,int iterationCount){
		if(resource.getResourceType().equals("dam:Asset")) {
			ContentFragment contentFragment = resource.adaptTo(ContentFragment.class);
			return getContentFragmentData(resource, contentFragment);
		}else if (resource.getResourceType().equals("sling:Folder") || resource.getResourceType().equals("sling:OrderedFolder") || resource.getResourceType().equals("nt:folder")){
			for (Resource child : resource.getChildren()) {
				if(child.getResourceType().equals("dam:Asset")){
					ContentFragment contentFragment = child.adaptTo(ContentFragment.class);
					jsonObject.add(child.getName(),getContentFragmentData(child,contentFragment));
				}else if (iterationCount == 1 && (child.getResourceType().equals("sling:Folder") || child.getResourceType().equals("sling:OrderedFolder") || child.getResourceType().equals("nt:folder"))){
					jsonObject.add(child.getName(),getFragmentData(child,new JsonObject(),iterationCount+1));
				}
			}
			return jsonObject;
		}else{
			JsonObject responseObj = new JsonObject();
			responseObj.addProperty("message","The provided path doesn't contain the content fragment please check");
			return responseObj;
		}
	}

	@Override
	public JsonArray getFragmentDataArr(Resource resource, JsonArray jsonArray, int iterationCount){
		if(resource.getResourceType().equals("dam:Asset")) {
			ContentFragment contentFragment = resource.adaptTo(ContentFragment.class);
			jsonArray.add(getContentFragmentData(resource, contentFragment));
			return jsonArray;
		}else if (resource.getResourceType().equals("sling:Folder") || resource.getResourceType().equals("sling:OrderedFolder") || resource.getResourceType().equals("nt:folder")){
			for (Resource child : resource.getChildren()) {
				if(child.getResourceType().equals("dam:Asset")){
					ContentFragment contentFragment = child.adaptTo(ContentFragment.class);
					jsonArray.add(getContentFragmentData(child,contentFragment));
				}else if (iterationCount == 1 && (child.getResourceType().equals("sling:Folder") || child.getResourceType().equals("sling:OrderedFolder") || child.getResourceType().equals("nt:folder"))){
					getFragmentDataArr(child,jsonArray,iterationCount+1);
				}
			}
			return jsonArray;
		}else{
			JsonObject responseObj = new JsonObject();
			responseObj.addProperty("message","The provided path doesn't contain the content fragment please check");
			jsonArray.add(responseObj);
			return jsonArray;
		}
	}


	public JsonObject getContentFragmentData(Resource resource,ContentFragment contentFragment){
		Iterator<ContentElement> elements = contentFragment.getElements();
		JsonObject contentDataObject = new JsonObject();
		while(elements.hasNext()){
			ContentElement contentElement = elements.next();
			FragmentTemplate fragmentTemplate = contentFragment.getTemplate();
			String elementType = fragmentTemplate.getForElement(contentElement).getDataType().getTypeString();
			if(!elementType.equals("content-fragment")) {
				contentDataObject.addProperty(contentElement.getName(),contentElement.getContent());
			}
			else{
				Resource referenceResource = resource.getResourceResolver().getResource(contentElement.getContent());
				if(Objects.nonNull(referenceResource)) {
					contentDataObject.add(contentElement.getName(), getContentFragmentData(resource, Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
				}
			}
		}
		return contentDataObject;
	}
}
