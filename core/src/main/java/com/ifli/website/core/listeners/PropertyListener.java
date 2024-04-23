package com.ifli.website.core.listeners;

import com.day.cq.commons.SlingRepositoryException;
import com.day.cq.commons.jcr.JcrConstants;
import com.ifli.website.core.constants.UserManagementConstants;
import com.ifli.website.core.services.ListenerConfigurationService;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.jcr.api.SlingRepository;
import org.osgi.service.component.ComponentContext;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Deactivate;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.*;
import javax.jcr.observation.Event;
import javax.jcr.observation.EventIterator;
import javax.jcr.observation.EventListener;
import javax.jcr.observation.ObservationManager;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;


@SuppressWarnings({"AEM Rules:AEM-7","squid:S2221"})
@Component(immediate = true,service = EventListener.class)
public class PropertyListener implements EventListener  {
	private final Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	SlingRepository slingRepository;

	private ObservationManager observationManager;

	@SuppressWarnings("AEM Rules:AEM-3")
	private Session session;

	@Reference
	ResourceHelper resourceHelper;

	@Reference
	ListenerConfigurationService listenerConfigurationService;

	@Activate
	protected void activate(ComponentContext context) {
		try {
			String experienceFragmentPath = listenerConfigurationService.getExperienceFragmentPath();
			String[] path = experienceFragmentPath.split(",");
			boolean listenerConfig=listenerConfigurationService.article_checkbox();
			logger.debug("Experience Fragmnet listenerConfig :{}"+listenerConfig);
			if(listenerConfig == true) {
				for (int i = 0;i< path.length; i++) {
					session = slingRepository.loginService(UserManagementConstants.SUB_SERVICE,null);
					observationManager = session.getWorkspace().getObservationManager();
					logger.debug("Paths"+path[i]);
					observationManager.addEventListener(this, Event.PROPERTY_CHANGED | Event.PROPERTY_ADDED, path[i].concat("/"), true, null, null, false);
				}
			}
		} catch (SlingRepositoryException | RepositoryException e) {
			logger.error("SlingRepositoryException OR RepositoryException Exception:" + e.getMessage());
		}catch (Exception e) {
			logger.error("Exception:" + e.getMessage());
		}
	}

	@Deactivate
	protected void deactivate(ComponentContext context) {
		try {
			if (observationManager != null) {
				observationManager.removeEventListener(this);
				logger.debug(">>>>>>>>>>>Remove Listener");
			}
		} catch (RepositoryException e) {
			logger.error("Deactivate Listener",e.getMessage()
			);
		}
	}

	@Override
	public void onEvent(EventIterator eventIterator) {
		while (eventIterator.hasNext()) {
			Event event = eventIterator.nextEvent();
			int eventType = event.getType();
			logger.debug(">>>>> Property Changed = '{}'");
			if (eventType == Event.PROPERTY_CHANGED) {
				try {
					callPropertyChanged(event.getPath().toString());
				} catch (RepositoryException e) {
					logger.error("Propert Chagned Failed"+e.getMessage());
				}
			}

			if(eventType==Event.PROPERTY_ADDED){
				try {
					callPropertyAdded(event.getPath().toString());
				} catch (RepositoryException e) {
					logger.error("Propert Changed Failed"+e.getMessage());
				}
			}
		}
	}

	private void callPropertyChanged(String event){
		ResourceResolver resourceResolver = null;
		Session session = null;
		try {
			resourceResolver=resourceHelper.getResourceResolver();
			session= resourceResolver.adaptTo(Session.class);
			String[] paths=event.split("/"+JcrConstants.JCR_CONTENT);


			String propertfieldname=paths[paths.length-1].replace("/","").replace("root","");
			if(!propertfieldname.contains("cq:") && !propertfieldname.contains("jcr:")){
				logger.debug(">>>>> Property Changed = '{}'",propertfieldname);
				String exppage = event;
				Node experienceFragmentPath = resourceResolver.getResource(exppage).getParent().getParent().adaptTo(Node.class);
				QueryManager queryManager = session.getWorkspace().getQueryManager();
				StringBuffer stringBuffer = new StringBuffer();
				stringBuffer.append("SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE([/content/ifliwebsite/in]) and s.[fragmentVariationPath]='"+experienceFragmentPath.getPath().toString()+"'");
				logger.debug("stringBuffer " + stringBuffer.toString());
				Query query = queryManager.createQuery(stringBuffer.toString(), Query.JCR_SQL2);
				QueryResult queryResult = query.execute();
				NodeIterator nodeIterator = queryResult.getNodes();
				while (nodeIterator.hasNext()) {
					paths=event.split("/"+JcrConstants.JCR_CONTENT);
					propertfieldname=paths[paths.length-1].replace("/","").replace("root","");
					Node nodetest = nodeIterator.nextNode();
					Node pagejcrnode=nodetest.getParent().getParent().getParent();
					Node propertypage=resourceResolver.getResource(paths[0]+"/jcr:content").adaptTo(Node.class);
					if(propertypage.getProperty(propertfieldname).isMultiple()){
						Value[] tagname= propertypage.getProperty(propertfieldname).getValues();

						if(propertfieldname.equals("cat_type") || propertfieldname.equals("treasuretagging")){
							if (tagname != null) {

								String []tagsarray=new String[tagname.length];
								for (int i = 0, n = tagname.length; i < n; i++) {
									tagsarray[i]=tagname[i].toString();
								}
								pagejcrnode.setProperty(propertfieldname,tagsarray);
							}
						}
					}else {
						pagejcrnode.setProperty(propertfieldname,propertypage.getProperty(propertfieldname).getString());
					}
					session.save();

				}
			}
		}catch (Exception e){
			logger.error("Exception "+e.getMessage());
		}finally {
			if (resourceResolver.isLive() && resourceResolver != null) {
				resourceResolver.close();
			}
			if(session.isLive() && session != null) {
				session.logout();
			}
		}

	}
	private void callPropertyAdded(String event){
		ResourceResolver resourceResolver = null;
		Session session = null;
		try {
			logger.debug(">>>>> Property Added = '{}'"+ event);
			resourceResolver=resourceHelper.getResourceResolver();
			session= resourceResolver.adaptTo(Session.class);
			String[] paths=event.split("/"+JcrConstants.JCR_CONTENT);


			String propertfieldname=paths[paths.length-1].replace("/","");
			if(!propertfieldname.contains("cq:") && !propertfieldname.contains("jcr:")){
				logger.debug(">>>>> Property Changed = '{}'",propertfieldname);
				String exppage = event;
				Node experienceFragmentPath = resourceResolver.getResource(exppage).getParent().getParent().adaptTo(Node.class);
				QueryManager queryManager = session.getWorkspace().getQueryManager();
				StringBuffer stringBuffer = new StringBuffer();
				stringBuffer.append("SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE([/content/ifliwebsite/in]) and s.[fragmentVariationPath]='"+experienceFragmentPath.getPath().toString()+"'");
				logger.debug("stringBuffer " + stringBuffer.toString());
				Query query = queryManager.createQuery(stringBuffer.toString(), Query.JCR_SQL2);
				QueryResult queryResult = query.execute();
				NodeIterator nodeIterator = queryResult.getNodes();
				while (nodeIterator.hasNext()) {
					paths=event.split("/"+JcrConstants.JCR_CONTENT);
					propertfieldname=paths[paths.length-1].replace("/","");
					Node nodetest = nodeIterator.nextNode();
					Node pagejcrnode=nodetest.getParent().getParent().getParent();
					logger.debug("Page Path"+pagejcrnode.getPath().toString());
					Node propertypage=resourceResolver.getResource(paths[0]+"/"+JcrConstants.JCR_CONTENT).adaptTo(Node.class);
					if(propertypage.getProperty(propertfieldname).isMultiple()){
						Value[] tagname= propertypage.getProperty(propertfieldname).getValues();

						if(propertfieldname.equals("cat_type") || propertfieldname.equals("treasuretagging")){
							if (tagname != null) {

								String []tagsarray=new String[tagname.length];
								for (int i = 0, n = tagname.length; i < n; i++) {
									tagsarray[i]=tagname[i].toString();
								}
								pagejcrnode.setProperty(propertfieldname,tagsarray);
							}
						}
					}else {
						pagejcrnode.setProperty(propertfieldname,propertypage.getProperty(propertfieldname).getString());
					}
					session.save();

				}
			}
		}catch (Exception e){
			logger.error("Exception "+e.getMessage());
		}finally {
			if (resourceResolver.isLive() && resourceResolver != null) {
				resourceResolver.close();
			}
			if(session.isLive() && session != null) {
				session.logout();
			}
		}

	}
}
