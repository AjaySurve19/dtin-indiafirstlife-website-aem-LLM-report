package com.ifli.website.core.models;

import com.day.cq.commons.jcr.JcrConstants;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.jcr.resource.api.JcrResourceConstants;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.SlingObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.annotation.PostConstruct;
import javax.jcr.Node;
import javax.jcr.NodeIterator;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@SuppressWarnings("squid:S2221")
@Model(adaptables = SlingHttpServletRequest.class,defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class ListicleSchema {

	Logger logger = LoggerFactory.getLogger(this.getClass());
	@SlingObject
	Resource resource;

	@OSGiService
	ResourceHelper resourceHelper;


	String comppath;
	@PostConstruct
	public void activate() {
		try{
		logger.info("Infor{} "+ resource.getPath());
		ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
		Resource resourcepath = resourceResolver.getResource(resource.getPath());
		List<String> titles = new ArrayList<>();
		if(Objects.nonNull(resourcepath)){
			Node childnodes=resourceResolver.getResource(resourcepath.getPath()).adaptTo(Node.class);
			if(childnodes.hasNodes()){
				NodeIterator innercards=childnodes.getNodes();
				while(innercards.hasNext()){
					Node children=innercards.nextNode();
					if(children.hasProperty(JcrResourceConstants.SLING_RESOURCE_TYPE_PROPERTY)){
						if((children.getProperty(JcrResourceConstants.SLING_RESOURCE_TYPE_PROPERTY).getString().equals("ifliwebsite/components/teaser"))){
							titles.add("\""+children.getProperty(JcrConstants.JCR_TITLE).getString()+ "\"");
						}
					}
				}
			}
			String name="";
			if(childnodes.getParent().hasProperty(JcrResourceConstants.SLING_RESOURCE_TYPE_PROPERTY)){

				//if(childnodes.getParent().getProperty(JcrResourceConstants.SLING_RESOURCE_TYPE_PROPERTY).equals("ifliwebsite/components/title")){
					Node titlenodes=childnodes.getParent();
					if(titlenodes.hasNodes()){
						NodeIterator titleiterator=titlenodes.getNodes();
						while (titleiterator.hasNext()){
							Node innertitle=titleiterator.nextNode();
							if(innertitle.getProperty(JcrResourceConstants.SLING_RESOURCE_TYPE_PROPERTY).getString().equals("ifliwebsite/components/title")){
								name=innertitle.getProperty(JcrConstants.JCR_TITLE).getString();
							}
						}
					}
					if(name.equals("")){
						if(childnodes.hasProperty("sectionheading")){
							name=childnodes.getProperty("sectionheading").getString();
						}
					}

				}

			String schema="";
			schema+="{\n" +
					"     \"@context\": \"https://schema.org/\"," +
					"     \"@type\": \"ItemList\"," +
					"  \"itemListElement\": "+titles+","+
					"\"itemListOrder\":\"https://schema.org/ItemListOrderDescending\","+
					"\"name\": \""+name+"\""+
					"}";
			comppath=schema;
		}

		}catch (Exception e){
			logger.error("Error:{}"+e.getMessage());
		}
	}
	public String schema() {
		return comppath;
	}
}
