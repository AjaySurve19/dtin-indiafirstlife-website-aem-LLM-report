package com.ifli.website.core.models;

import com.ifli.website.core.services.ContentFragmentReaderService;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;

import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.RequestAttribute;

import java.util.*;

@SuppressWarnings("squid:S2221")
@Model(adaptables = { SlingHttpServletRequest.class }, resourceType = "", defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class CFListModel {
	Logger logger = LoggerFactory.getLogger(this.getClass());
	@RequestAttribute
	public String resourcePath;
	@OSGiService
	ContentFragmentReaderService contentFragmentReaderService;

	@OSGiService
	ResourceHelper resourceHelper;
	public List<Map> getData(){
		if(Objects.nonNull(resourcePath)){
			ResourceResolver resourceResolver=null;
			try {
				resourceResolver = resourceHelper.getResourceResolver();
				Resource resource = resourceResolver.getResource(resourcePath);
				if(Objects.isNull(resource)){
					logger.info("Path Doesn't exist in repo. PATH: {}",resourcePath);
					return null;
				}
				return contentFragmentReaderService.getFragmentDataList(resource,new ArrayList<>(), 1);
			} catch (LoginException e) {
				logger.error("LoginException",e.getMessage());
			}catch (Exception e){
				logger.error("CFListModel Exception",e.getMessage());
			}finally {
				if (Objects.nonNull(resourceResolver) && resourceResolver.isLive()){
					resourceResolver.close();
				}
			}
		}
		return null;
	}
}
