package com.ifli.website.core.schedulers;

import com.day.cq.replication.ReplicationActionType;
import com.day.cq.replication.ReplicationException;
import com.day.cq.replication.Replicator;
import com.ifli.website.core.constants.UserManagementConstants;
import com.ifli.website.core.services.NavUpdateService;
import com.ifli.website.core.services.ResourceHelper;

import org.apache.jackrabbit.vault.fs.api.PathFilterSet;
import org.apache.jackrabbit.vault.fs.api.ProgressTrackerListener;
import org.apache.jackrabbit.vault.fs.config.DefaultWorkspaceFilter;
import org.apache.jackrabbit.vault.packaging.JcrPackage;
import org.apache.jackrabbit.vault.packaging.JcrPackageDefinition;
import org.apache.jackrabbit.vault.packaging.JcrPackageManager;
import org.apache.jackrabbit.vault.packaging.PackageException;
import org.apache.jackrabbit.vault.packaging.PackagingService;
import org.apache.jackrabbit.vault.util.DefaultProgressListener;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ResourceResolverFactory;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.Objects;

import javax.jcr.RepositoryException;
import javax.jcr.Session;

@Component(service = Runnable.class,immediate = true)
@Designate(ocd = NavUpdateScheduler.Config.class)
public class NavUpdateScheduler implements Runnable{
	@Reference
	ResourceHelper resourceHelper;

	@Reference
	NavUpdateService navUpdateService;

	@Reference
	ResourceResolverFactory resourceResolverFactory;

	@Reference
	Replicator replicator;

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

	@SuppressWarnings("squid:S2221")
	@Override
	public void run() {
		logger.info("into the Nav scheduler RUN Method");

		try{
			boolean navs=navUpdateService.navUpdate("/content/dam/ifliwebsite/in/en/content-fragment/fund-details","");
			if(navs==true){
				logger.info("Updated Nav");
				packageCreation();
			}else {
				logger.info("Failed");
			}
		} catch (Exception e) {
			logger.error("LoginException: "+e.getMessage());
		}

	}

	@Activate
	protected void activate(final Config config){
		config.scheduler_expression();
		config.scheduler_concurrent();
	}

	public void  packageCreation(){
		ResourceResolver resourceResolver = null;
		Session session = null;
		JcrPackage pack=null;
		try {
			Map< String, Object > map = new HashMap< >();
			map.put(ResourceResolverFactory.SUBSERVICE, UserManagementConstants.SUB_SERVICE);
			resourceResolver = resourceResolverFactory.getServiceResourceResolver(map);
			session = resourceResolver.adaptTo(Session.class);
			logger.info("session=" + session.isLive());
			JcrPackageManager packageManager = PackagingService.getPackageManager(session);
			
			// Delete packages older than 4 days
			deleteOldPackages(packageManager, "fundsNavCreation", 4);
			
			String fundspkggroup = "fundsNavCreation";
			Date date = new Date(System.currentTimeMillis());
			String fundsPageCreation = "fundsNavCreation"
					+ date.toString().replaceAll(" ", "-").replaceAll(":", "-");

			pack= packageManager.create(fundspkggroup, fundsPageCreation, "1.0");
			logger.info("Package=" + pack);
			JcrPackageDefinition definition = pack.getDefinition();
			logger.info("Definition=" + definition);
			DefaultWorkspaceFilter filter = new DefaultWorkspaceFilter();
			String[] paths = {"/content/dam/ifliwebsite/in/en/content-fragment/fund-details","/content/ifliwebsite/in/en/funds-and-nav/fund-performance"};
			for (String nodePath : paths) {
				PathFilterSet pathFilterSet = new PathFilterSet();
				pathFilterSet.setRoot(String.valueOf(nodePath));
				filter.add(pathFilterSet);
			}
			logger.info("filter {}", filter);
			boolean autoSave = true;
			if(Objects.nonNull(definition)){ definition.setFilter(filter, autoSave);}
			ProgressTrackerListener listener = new DefaultProgressListener();
			logger.info("listener {}", listener);
			try{
				SimpleDateFormat formatter1 = new SimpleDateFormat("dd-MM-yyyy HH:mm:ss.SSS");
				Date beforeThreadtime = new Date(System.currentTimeMillis());
				String beforeTime = formatter1.format(beforeThreadtime);
				logger.info("Time before thread sleep {}", beforeTime);
				Thread.sleep(60000);
				Date afterThreadtime = new Date(System.currentTimeMillis());
				String afterTime = formatter1.format(afterThreadtime);
				logger.info("Time after thread sleep {}", afterTime);
				logger.info("pack node {}", pack.getNode());
				logger.info("pack node path {}", pack.getNode().getPath());
				logger.info("is node exists {}", session.nodeExists(pack.getNode().getPath()));
			}catch (Exception e){
				logger.error("Exception {}", e.getStackTrace());
			}

			packageManager.assemble(pack, listener);
			logger.info("pack=" + pack.getNode().getPath());
			if (pack.getNode() != null) {
				logger.info("Inside replication=" + pack.getNode().getPath());
				replicator.replicate(session, ReplicationActionType.ACTIVATE, pack.getNode().getPath());
				logger.info("replication Done");
			}
		} catch (RepositoryException e) {
			logger.error("RepositoryException: "+e.getStackTrace());
		} catch (IOException e) {
			logger.error("IOException: "+e.getStackTrace());
		} catch (PackageException e) {
			logger.error("PackageException: "+e.getStackTrace());
		} catch (ReplicationException e) {
			logger.error("ReplicationException: "+e.getStackTrace());
		} catch (LoginException e) {
			logger.error("LoginException: "+e.getStackTrace());
		}finally {
			if (pack!=null) {
				pack.close();
			}
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
	}
	
	private void deleteOldPackages(JcrPackageManager packageManager, String groupName, int daysOld) {
		try {
			long cutoffTime = System.currentTimeMillis() - (daysOld * 24L * 60L * 60L * 1000L);
			Date cutoffDate = new Date(cutoffTime);
			logger.info("Deleting packages from group '{}' older than {} days (before {})", groupName, daysOld, cutoffDate);
			
			for (JcrPackage pkg : packageManager.listPackages(groupName, false)) {
				try {
					JcrPackageDefinition pkgDef = pkg.getDefinition();
					if (pkgDef != null && pkgDef.getLastModified() != null) {
						Date pkgDate = pkgDef.getLastModified().getTime();
						if (pkgDate.before(cutoffDate)) {
							String pkgPath = pkg.getNode() != null ? pkg.getNode().getPath() : "unknown";
							logger.info("Deleting old package: {} (last modified: {})", pkgPath, pkgDate);
							packageManager.remove(pkg);
						}
					}
				} catch (Exception e) {
					logger.error("Error deleting package: {}", e.getMessage());
				} finally {
					if (pkg != null) {
						pkg.close();
					}
				}
			}
		} catch (Exception e) {
			logger.error("Error listing packages for deletion: {}", e.getMessage());
		}
	}
}
