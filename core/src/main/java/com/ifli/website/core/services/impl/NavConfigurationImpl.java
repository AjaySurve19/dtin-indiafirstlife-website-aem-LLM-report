package com.ifli.website.core.services.impl;

import com.ifli.website.core.services.ListenerConfigurationService;
import com.ifli.website.core.services.NavConfigurationService;
import com.ifli.website.core.services.NavUpdateService;
import org.osgi.service.component.ComponentContext;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.AttributeType;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

@Component(service = NavConfigurationService.class, immediate = true)
@Designate(ocd = NavConfigurationImpl.Config.class)
public class NavConfigurationImpl implements NavConfigurationService {

	String navAuthUrl;
	String navauthHeader;
	String navGrant_type;
	String navDetailsApiUrl;
	String navReturnsauthUrl;
	String navReturnsauthHeader;
	String navReturnsGrant_type;
	String navReturnsApiUrl;

	@ObjectClassDefinition(name = "Fund Performance API")
	public @interface Config {
		@AttributeDefinition(name = "Nav Auth Url",description = "Nav Authorization Token APi Url", required = false,type = AttributeType.STRING)
		String navAuthUrl() default  "";

		@AttributeDefinition(name = "Nav Auth Url  Authorizationn Header",description = "Nav Auth Url  Authorizationn Header", required = false,type = AttributeType.STRING)
		String navauthHeader() default  "";
		@AttributeDefinition(name = "Grant Type",description = "Nav Auth Url  Grant Type", required = false,type = AttributeType.STRING)
		String navGrant_type() default  "";

		@AttributeDefinition(name = "Nav Details API endpoint",description = "Nav Details API endpoint", required = false,type = AttributeType.STRING)
		String navDetailsApiUrl() default  "";


		@AttributeDefinition(name = "Nav Returns Auth Url",description = "Nav Returns Authorization Token APi Url", required = false,type = AttributeType.STRING)
		String navReturnsauthUrl() default  "";

		@AttributeDefinition(name = "Nav Returns Auth Url  Authorizationn Header",description = "Nav Returns Url  Authorizationn Header", required = false,type = AttributeType.STRING)
		String navReturnsauthHeader() default  "";

		@AttributeDefinition(name = "Grant Type",description = "Nav Returns Auth Url  Grant Type", required = false,type = AttributeType.STRING)
		String navReturnsGrant_type() default  "";

		@AttributeDefinition(name = "Nav Returns API endpoint",description = "Nav Returns API endpoint", required = false,type = AttributeType.STRING)
		String navReturnsApiUrl() default  "";

	}

	@Activate
	public void activate(final ComponentContext componentContext, Config config) {

		this.navAuthUrl=config.navAuthUrl();
		this.navauthHeader=config.navauthHeader();
		this.navGrant_type=config.navGrant_type();
		this.navDetailsApiUrl=config.navDetailsApiUrl();
		this.navReturnsauthUrl=config.navReturnsauthUrl();
		this.navReturnsauthHeader=config.navReturnsauthHeader();
		this.navReturnsGrant_type=config.navReturnsGrant_type();
		this.navReturnsApiUrl=config.navReturnsApiUrl();

	}

	@Override
	public String getNavauthUrl() {
		return navAuthUrl;
	}

	@Override
	public String getNavauthHeader() {
		return navauthHeader;
	}

	@Override
	public String getNavGrant_type() {
		return navGrant_type;
	}

	@Override
	public String getNavDetailsApiUrl() {
		return navDetailsApiUrl;
	}

	@Override
	public String getNavReturnsauthUrl() {
		return navReturnsauthUrl;
	}

	@Override
	public String getNavReturnsauthHeader() {
		return navReturnsauthHeader;
	}

	@Override
	public String getNavReturnsGrant_type() {
		return navReturnsGrant_type;
	}

	@Override
	public String getNavReturnsApiUrl() {
		return navReturnsApiUrl;
	}
}
