package com.ifli.website.core.models;

import com.ifli.website.core.models.services.IFLConfigModelService;
import com.ifli.website.core.services.IflWebsiteConfigService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;

import java.util.Map;
@Model(adaptables = SlingHttpServletRequest.class,
		defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class IFLConfigModel implements IFLConfigModelService {
	@OSGiService
	IflWebsiteConfigService iflWebsiteConfigService;
	@Override
	public Map<String, String> getConfigMap() {
		return iflWebsiteConfigService.getConfig();
	}
}
