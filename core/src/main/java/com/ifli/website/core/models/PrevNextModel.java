package com.ifli.website.core.models;

import com.ifli.website.core.models.services.InsuranceKiKitabIndexModelService;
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
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Model(adaptables = SlingHttpServletRequest.class,defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class PrevNextModel {

	@OSGiService
	InsuranceKiKitabIndexModelService insuranceKiKitabIndexModelService;
	@Inject
	ResourceResolverFactory resResolverFactory;
	@SlingObject
	Resource resource;

	@Inject
	@Default(values = "")
	private String searchPage;

	@Inject
	@Default(values = "")
	private String basepage;

	List<Object> mainMap = new ArrayList<>();

	@PostConstruct
	protected void init(){
		mainMap=insuranceKiKitabIndexModelService.getGalleryPrevNextModel(searchPage,basepage,resResolverFactory);
	}
	public List<Object> getGalleryPrevNextModel() {
		return mainMap;
	}
}
