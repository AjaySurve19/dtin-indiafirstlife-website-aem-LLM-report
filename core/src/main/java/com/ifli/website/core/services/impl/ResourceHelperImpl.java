package com.ifli.website.core.services.impl;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolverFactory;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.apache.sling.api.resource.ResourceResolver;
import com.ifli.website.core.services.ResourceHelper;
import java.util.HashMap;
import java.util.Map;

@Component(service = ResourceHelper.class)
public class ResourceHelperImpl implements ResourceHelper{


	@Reference
	ResourceResolverFactory resResolverFactory;

	@Override
	public ResourceResolver getResourceResolver() throws LoginException {
		Map<String, Object> map = new HashMap<String, Object>();
		map.put(ResourceResolverFactory.SUBSERVICE, "subServiceName");
		return resResolverFactory.getServiceResourceResolver(map);

	}
}
