package com.ifli.website.core.models;

import com.ifli.website.core.models.services.PodcastDetailsModelService;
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
public class PodcastDetailsModel {

	@OSGiService
	PodcastDetailsModelService podcastDetailsModelService;
	@Inject
	ResourceResolverFactory resResolverFactory;
	@SlingObject
	Resource resource;

	@Inject
	@Default(values = "")
	private String currentPage;

	@Inject
	@Default(values="")
	private String podcastcount;
	@Inject
	@Default(values = "")
	private String identifier;

	@Inject
	@Default(values = "")
	private String page;
	Map<String, List<Object>> mainMap=new HashMap<>();


	@PostConstruct
	protected void init(){
		mainMap=podcastDetailsModelService.getPodcastDetails(resResolverFactory,podcastcount,identifier,page,currentPage);
	}

	public Map<String, List<Object>> getPodcastDetails() {
		return mainMap;
	}
}
