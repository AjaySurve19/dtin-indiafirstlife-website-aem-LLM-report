package com.ifli.website.core.schedulers;
import com.ifli.website.core.services.PdfSitemapService;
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
import java.text.SimpleDateFormat;
import java.util.Date;

@SuppressWarnings("squid:S2221")
@Component(service = Runnable.class,immediate = true)
@Designate(ocd = PdfSitemapSyncSchedules.Config.class)
public class PdfSitemapSyncSchedules implements Runnable{

	@Reference
	PdfSitemapService pdfSitemapService;
	@Reference
	ResourceHelper resourceHelper;
	@ObjectClassDefinition(name="IFL PDF Sitemap Scheduler",description ="Add pdf data to the node by Scheduler" )
	public static @interface Config{
		@AttributeDefinition(name = "cron-job expression Image",description = "expected pattern as "
				+ "\"ss mm HH DayOfMonth Month DayOfWeek Year(optional)\""
				+ ", default=[0 0 0 ? * *] it will Fire at 00:00:00 AM every day")
		String scheduler_expression() default "0 0 0 ? * *";

		@AttributeDefinition(name = "concurrent task Pdf",description = "Whether or not to schedule this task concurrently")
		boolean scheduler_concurrent()default false;
	}

	private final Logger logger = LoggerFactory.getLogger(getClass());

	@SuppressWarnings("squid:S2259")
	@Override
	public void run() {
		logger.info("into the RUN Method");

		Session session= null;
		ResourceResolver resourceResolver = null;
		try{
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);
			boolean resultImages=pdfSitemapService
					.createdPdfSitemap("/content/ifliwebsite/in/pdfdatasitemap", "pdf");;
			if(resultImages==true){
				logger.info("Updated PDF Sitemap Successful"+" Date : "+new SimpleDateFormat("dd-MM-yyyy").format(new Date()));
				logger.debug("Updated PDF Sitemap Successful"+" Date : "+new SimpleDateFormat("dd-MM-yyyy").format(new Date()));
			}else{
				logger.debug("FAILURE IN Updation of Sitemap");
			}
		}catch (LoginException e) {
			logger.error("LoginException",e.getMessage());
		}catch (Exception e){
			logger.error("FAILURE IN Updation of Sitemap :"+new SimpleDateFormat("dd-MM-yyyy").format(new Date()));
			logger.error("Failure of Sitemap :"+e.toString());
		}finally {
			if (session.isLive() && session != null) {
				session.logout();
			}
		}

	}

	@Activate
	protected void activate(final Config config){
		config.scheduler_expression();
		config.scheduler_concurrent();
	}
}
