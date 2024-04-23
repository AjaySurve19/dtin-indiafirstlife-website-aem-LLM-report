package com.ifli.website.core.listeners;

import com.day.cq.commons.SlingRepositoryException;
import com.day.cq.commons.jcr.JcrConstants;
import com.ifli.website.core.constants.UserManagementConstants;
import com.ifli.website.core.services.ListenerConfigurationService;
import com.ifli.website.core.services.ResourceHelper;

import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.jcr.api.SlingRepository;
import org.apache.sling.jcr.resource.api.JcrResourceConstants;
import org.osgi.service.component.ComponentContext;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Deactivate;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.*;
import javax.jcr.lock.LockException;
import javax.jcr.nodetype.ConstraintViolationException;
import javax.jcr.nodetype.NoSuchNodeTypeException;
import javax.jcr.observation.Event;
import javax.jcr.observation.EventIterator;
import javax.jcr.observation.EventListener;
import javax.jcr.observation.ObservationManager;
import javax.jcr.version.VersionException;

@SuppressWarnings({"AEM Rules:AEM-7","squid:S2221"})
@Component(immediate = true,service = EventListener.class)
public class PagePropertyListener implements EventListener {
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
			String pagepaths = listenerConfigurationService.pagepaths();
			String[] path = pagepaths.split(",");
			session = slingRepository.loginService(UserManagementConstants.SUB_SERVICE,null);
			observationManager = session.getWorkspace().getObservationManager();
			boolean listenerConfig=listenerConfigurationService.article_checkbox();
			logger.debug("listenerConfig Page Config"+listenerConfig);
			if(listenerConfig == true) {
				for (int i = 0;i< path.length; i++) {
					logger.debug("Paths");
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
					logger.error("Propert Chagned Failed" + e.getMessage());
				}
			}
			if (eventType == Event.PROPERTY_ADDED) {
				try {
					callPropertyChanged(event.getPath().toString());
				} catch (RepositoryException e) {
					logger.error("Propert Added Failed" + e.getMessage());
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

			try{
				String propertfieldname=paths[paths.length-1].replace("/","").replace("root","");
				if(!propertfieldname.contains("cq:") || !propertfieldname.contains("jcr:")){
					logger.debug(">>>>>Page Property Changed = '{}'",propertfieldname);

					paths=event.split("/"+JcrConstants.JCR_CONTENT);

					Node pagejcrnode=resourceResolver.getResource(paths[0]+"/jcr:content").adaptTo(Node.class);

					String expgpage=findResourceType(pagejcrnode,"ifliwebsite/components/experiencefragment");
					Node propertypage=resourceResolver.getResource(expgpage+"/jcr:content").adaptTo(Node.class);
					if(pagejcrnode.getProperty(propertfieldname).isMultiple()){
						Value[] tagname= pagejcrnode.getProperty(propertfieldname).getValues();

						if(propertfieldname.equals("cat_type") || propertfieldname.equals("treasuretagging")){
							if (tagname != null) {

								String []tagsarray=new String[tagname.length];
								for (int i = 0, n = tagname.length; i < n; i++) {
									tagsarray[i]=tagname[i].toString();
								}
								propertypage.setProperty(propertfieldname,tagsarray);
							}
						}
					}else {
						propertypage.setProperty(propertfieldname,pagejcrnode.getProperty(propertfieldname).getString());
					}
					session.save();

				}
			}
			catch (AccessDeniedException ex) {
				logger.error("AccessDeniedException Exception "+ex.getMessage());
			} catch (LockException ex) {
				logger.error("LockException Exception "+ex.getMessage());
			} catch (ItemExistsException ex) {
				logger.error("ItemExistsException Exception "+ex.getMessage());
			} catch (ReferentialIntegrityException ex) {
				logger.error("ReferentialIntegrityException Exception "+ex.getMessage());
			} catch (InvalidItemStateException ex) {
				logger.error("InvalidItemStateException Exception "+ex.getMessage());
			}  catch (ValueFormatException ex) {
				logger.error("ValueFormatException Exception "+ex.getMessage());
			} catch (ConstraintViolationException ex) {
				logger.error("ConstraintViolationException Exception "+ex.getMessage());
			} catch (PathNotFoundException ex) {
				logger.error("PathNotFoundException Exception "+ex.getMessage());
			} catch (VersionException ex) {
				logger.error("VersionException Exception "+ex.getMessage());
			} catch (NoSuchNodeTypeException ex) {
				logger.error("NoSuchNodeTypeException Exception "+ex.getMessage());
			} catch (RepositoryException ex) {
				logger.error("RepositoryException Exception "+ex.getMessage());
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
	// Method to recursively search for a particular sling:resourceType
	public String findResourceType(Node node, String targetResourceType) throws RepositoryException {
		// Check if the current node has the target sling:resourceType
		if (node.hasProperty(JcrResourceConstants.SLING_RESOURCE_TYPE_PROPERTY)) {
			Property resourceTypeProp = node.getProperty(JcrResourceConstants.SLING_RESOURCE_TYPE_PROPERTY);
			String resourceTypeValue = resourceTypeProp.getString();
			if (resourceTypeValue.equals(targetResourceType)) {
				String fargmentvariation=node.getProperty("fragmentVariationPath").getString();
				return fargmentvariation; // Return the path of the node
			}
		}

		// Traverse through child nodes recursively
		if (node.hasNodes()) {
			NodeIterator nodeIterator = node.getNodes();
			while (nodeIterator.hasNext()) {
				Node childNode = nodeIterator.nextNode();
				String result = findResourceType(childNode, targetResourceType);
				if (result != null) {
					return result; // If found in child node, return the result
				}
			}
		}

		// If not found, return null
		return null;
	}
}
