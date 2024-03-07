package com.ifli.website.core.models.services;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.api.resource.ResourceResolverFactory;
import java.util.List;
import java.util.Map;

public interface InsuranceKiKitabIndexModelService {
	public Map<String, List<Object>> getIndexPageData(String currentPage, ResourceResolverFactory resResolverFactory);

	public Map<String, List<Object>> getRelatedData(String basepage,String currentpage, ResourceResolverFactory resResolverFactory);
	public List<Object> getGalleryPrevNextModel(String searchpath,String basepage, ResourceResolverFactory resResolverFactory);
}
