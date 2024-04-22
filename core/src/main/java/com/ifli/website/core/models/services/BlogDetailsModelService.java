package com.ifli.website.core.models.services;

import org.apache.sling.api.resource.ResourceResolverFactory;

import java.util.List;
import java.util.Map;

public interface BlogDetailsModelService {
	Map<String, List<Object>> getBlogDetails(String currentPage,ResourceResolverFactory resourceResolverFactory);

	Map<String, List<Object>> getListBlogDetails(String identifier,List<String> tags,String count , String  basepagepath,boolean specificpath,String pagepath,boolean blogpage,List<String> pagetags,String blogpagepath,boolean catpage, ResourceResolverFactory resourceResolverFactory);

}
