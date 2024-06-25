package com.ifli.website.core.services.impl;

import com.ifli.website.core.services.IflWebsiteConfigService;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.AttributeType;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

@Designate(ocd = IflWebsiteConfigImpl.Config.class)
@Component(service = IflWebsiteConfigService.class, immediate = true)
public class IflWebsiteConfigImpl implements IflWebsiteConfigService {
	private Map<String, String> configMap;
	@ObjectClassDefinition(name = "IFL Website - API Configuration",description = "API token and domain url")
	public @interface Config {
		@AttributeDefinition(name = "API Domain For TYK and NDP API",required = false,description = "API Domain url For TYK and NDP API",type = AttributeType.STRING)
		String tyk_ndp_apiDomain() default "";

		@AttributeDefinition(name = "Analytics Script",required = false,description = "Analytics Script",type = AttributeType.STRING)
		String anlaytics();

		@AttributeDefinition(name = "Website Domain",required = false,description = "Website Domain",type = AttributeType.STRING)
		String websiteDomain();
	}

	@Activate
	public void activate(Config config) {
		this.configMap = new LinkedHashMap<>();
		this.configMap.put("tyk_ndp_apiDomain", config.tyk_ndp_apiDomain());
		this.configMap.put("anlaytics",config.anlaytics());
		this.configMap.put("websiteDomain",config.websiteDomain());

	}

	@Override
	public Map<String, String> getConfig() {
		return Collections.unmodifiableMap(this.configMap);
	}

}
