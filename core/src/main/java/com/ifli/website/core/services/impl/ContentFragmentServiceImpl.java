package com.ifli.website.core.services.impl;

import com.ifli.website.core.services.ContentFragmentService;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ResourceResolverFactory;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Component(service = ContentFragmentService.class, immediate = true)
public class ContentFragmentServiceImpl implements  ContentFragmentService{
	@Reference
	ResourceResolverFactory resourceResolverFactory;

	@Reference
	ResourceHelper resourceHelper;
	@Override
	public List<Resource> getContentFragments(String folderPath) throws LoginException {
		List<Resource> contentFragments = new ArrayList<>();
		ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
		Resource folderResource = resourceResolver.getResource(folderPath);

		if (folderResource != null) {
			for (Resource child : folderResource.getChildren()) {
//                if (child.isResourceType("your/project/content-fragment-type")) {
				contentFragments.add(child);
//                }
			}
		}
		return contentFragments;
	}
}
