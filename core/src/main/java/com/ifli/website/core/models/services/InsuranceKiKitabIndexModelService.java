package com.ifli.website.core.models.services;
import org.apache.sling.api.resource.ResourceResolverFactory;
import java.util.List;
import java.util.Map;

public interface InsuranceKiKitabIndexModelService {
	public Map<String, List<Object>> getIndexPageData(String currentPage, ResourceResolverFactory resResolverFactory);
}
