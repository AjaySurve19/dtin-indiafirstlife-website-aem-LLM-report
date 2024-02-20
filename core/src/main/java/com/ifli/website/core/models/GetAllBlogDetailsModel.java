package com.ifli.website.core.models;

import com.ifli.website.core.models.services.BlogDetailsModelService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolverFactory;
import org.apache.sling.models.annotations.Default;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.SlingObject;

import javax.annotation.PostConstruct;
import javax.inject.Inject;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Model(adaptables = SlingHttpServletRequest.class,defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class GetAllBlogDetailsModel {

	@OSGiService
	BlogDetailsModelService blogDetailsModelService;
	@Inject
	ResourceResolverFactory resResolverFactory;
	@SlingObject
	Resource resource;

	@Inject
	@Default(values = "")
	private String identifier;
	@Inject
	@Default(values = "")
	private List<String>  tags;

	@Inject
	@Default(values = "")
	private String count;
	@Inject
	@Default(values = "")
	private String basepagepath;

	@Inject
	@Default(values = "")
	private String specificpath;
	@Inject
	@Default(values = "")
	String pagepath;
	Map<String, List<Object>> dataMap=new HashMap<>();


	@PostConstruct
	protected void init(){
		boolean specificpath=Boolean.parseBoolean(this.specificpath);
		dataMap=blogDetailsModelService.getListBlogDetails(identifier,tags,count,basepagepath,specificpath,pagepath,resResolverFactory);;
	}

	public Map<String, List<Object>> getListBlogDetails() {
		return dataMap;
	}
}
