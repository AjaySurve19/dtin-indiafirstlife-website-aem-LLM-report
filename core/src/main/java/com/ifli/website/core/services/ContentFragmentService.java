package com.ifli.website.core.services;

import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.Resource;

import java.util.List;
public interface ContentFragmentService {
	List<Resource> getContentFragments(String folderPath) throws LoginException;
}
