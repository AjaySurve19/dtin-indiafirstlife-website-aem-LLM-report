package com.ifli.website.core.models;

import com.ifli.website.core.services.ContentFragmentReaderService;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.RequestAttribute;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.HashMap;
import java.util.Map;
import java.util.Objects;

@Model(adaptables = { SlingHttpServletRequest.class }, resourceType = "", defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class CFModel {

	Logger logger = LoggerFactory.getLogger(this.getClass());
	@RequestAttribute
	public String resourcePath;
	@OSGiService
	ContentFragmentReaderService contentFragmentReaderService;
	@OSGiService
	ResourceHelper resourceHelper;

	public Map<String,Object> getData(){
		if(Objects.nonNull(resourcePath)){
			try {
				ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
				Resource resource = resourceResolver.getResource(resourcePath);
				if(Objects.isNull(resource)){
					logger.info("Path Doesn't exist in repo. PATH: {}",resourcePath);
					return null;
				}
				return contentFragmentReaderService.getFragmentData(resource,new HashMap<>(), 1);
			} catch (LoginException e) {
				logger.error("LoginException",e.getMessage());
				return null;
			}
		}
		return null;
	}
}
