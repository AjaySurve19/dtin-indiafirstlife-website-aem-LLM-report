package com.ifli.website.core.services.impl;

import com.ifli.website.core.services.ListenerConfigurationService;
import org.osgi.service.component.ComponentContext;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.AttributeType;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

@Component(service = ListenerConfigurationService.class, immediate = true)
@Designate(ocd = ListenerConfigurationServiceImpl.Config.class)
public class ListenerConfigurationServiceImpl implements ListenerConfigurationService {
	boolean articleCheckbox;

	String experience_path;


	String pagepaths;

	@ObjectClassDefinition(name = "Listener For Blogs And Treasure Content Individual page")
	public @interface Config {

		@AttributeDefinition(name = "Checkbox to allow listener", required = false,type = AttributeType.BOOLEAN)
		public boolean article_checkbox() default false;

		@AttributeDefinition(name = "Fragment Path", required = false,type = AttributeType.STRING)
		String experience_path() default  "";

		@AttributeDefinition(name = "Page Path", required = false,type = AttributeType.STRING)
		String pagepaths();
	}

	@Activate
	public void activate(final ComponentContext componentContext, ListenerConfigurationServiceImpl.Config config) {
		this.articleCheckbox = config.article_checkbox();
		this.experience_path = config.experience_path();
		this.pagepaths=config.pagepaths();
	}

	@Override
	public boolean article_checkbox(){
		return articleCheckbox;
	}

	@Override
	public String getExperienceFragmentPath(){
		return experience_path;
	}

	@Override
	public String pagepaths() {
		return pagepaths;
	}

}

