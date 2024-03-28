package com.ifli.website.core.services.impl;

import com.ifli.website.core.services.CommonConfigService;
import com.ifli.website.core.services.ListenerConfigurationService;
import org.osgi.service.component.ComponentContext;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.AttributeType;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;


@Component(service =CommonConfigService.class, immediate = true)
@Designate(ocd = CommonConfigImpl.Config.class)
public class CommonConfigImpl implements CommonConfigService {
	String domainName;

	@ObjectClassDefinition(name = "Common Configuration IFLWebsite")
	public @interface Config {
		@AttributeDefinition(name = "Domain Name", required = false,type = AttributeType.STRING)
		public String domainName();
	}
	@Activate
	public void activate(final ComponentContext componentContext, CommonConfigImpl.Config config) {
		this.domainName=config.domainName();
	}
	@Override
	public String domainName() {
		return domainName;
	}
}
