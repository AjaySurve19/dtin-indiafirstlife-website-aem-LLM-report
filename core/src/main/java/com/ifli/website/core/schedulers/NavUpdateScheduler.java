package com.ifli.website.core.schedulers;

import com.ifli.website.core.services.NavUpdateService;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.Session;

@Component(service = Runnable.class,immediate = true)
@Designate(ocd = NavUpdateScheduler.Config.class)
public class NavUpdateScheduler implements Runnable{
	@Reference
	ResourceHelper resourceHelper;

	@Reference
	NavUpdateService navUpdateService;

	@ObjectClassDefinition(name="Funds Nav Scheduler",description ="Update Nav for the funds in content fragment" )
	public static @interface Config{
		@AttributeDefinition(name = "cron-job expression",description = "expected pattern as "
				+ "\"ss mm HH DayOfMonth Month DayOfWeek Year(optional)\""
				+ ", default=[0 0 0 ? * *] it will Fire at 00:00:00 AM every day")
		String scheduler_expression() default "0 0 0 ? * *";

		@AttributeDefinition(name = "concurrent task",description = "Whether or not to schedule this task concurrently")
		boolean scheduler_concurrent()default false;
	}

	private final Logger logger = LoggerFactory.getLogger(getClass());

	@Override
	public void run() {
		logger.info("into the RUN Method");

		Session session= null;
		ResourceResolver resourceResolver = null;
		try{
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);
	 			boolean navs=navUpdateService.navUpdate("/content/dam/ifliwebsite/in/en/content-fragment/fund-details","");
			if(navs==true){
				logger.debug("Updated Nav");
			}else {
				logger.debug("Failed");
			}
		} catch (LoginException e) {
			logger.error("LoginException: "+e.getMessage());
		}

	}

	@Activate
	protected void activate(final Config config){
		config.scheduler_expression();
		config.scheduler_concurrent();
	}
}
