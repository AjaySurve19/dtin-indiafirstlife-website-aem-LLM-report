package com.ifli.website.core.models;

import com.ifli.website.core.services.ContentFragmentService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.Optional;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;
import org.apache.sling.api.resource.Resource;


import java.util.ArrayList;
import java.util.List;

@Model(adaptables = { Resource.class},defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class ContentFragmentModel {
	@ValueMapValue
	private String contentFragmentPath;

	@OSGiService
	ContentFragmentService contentFragmentService;

	private List<Resource> contentFragmentsList;

	public List<Resource> getContentFragmentsList() throws LoginException {
		if (contentFragmentsList == null) {
			contentFragmentsList = contentFragmentService.getContentFragments(contentFragmentPath);
		}
		return new ArrayList<>(contentFragmentsList);
	}
}
