package com.ifli.website.core.models.services;

import org.apache.sling.api.resource.ResourceResolverFactory;

import java.util.List;
import java.util.Map;

public interface PodcastDetailsModelService {
	Map<String, List<Object>> getPodcastDetails(ResourceResolverFactory resourceResolverFactory, String podcastcount, String identifier,String page,String currentPage);
}
