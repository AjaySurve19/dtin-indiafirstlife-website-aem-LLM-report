package com.ifli.website.core.models;
import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.wcm.api.NameConstants;
import com.day.cq.wcm.api.Page;
import com.day.cq.wcm.api.PageManager;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import javax.annotation.PostConstruct;
import javax.inject.Inject;
import javax.jcr.*;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.Objects;

@SuppressWarnings({"squid:S2221","squid:CallToDeprecatedMethod"})
@Model(adaptables = SlingHttpServletRequest.class,defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class AnalyticsModel {


	@SuppressWarnings("squid:ClassVariableVisibilityCheck")
	public String name;
	@SuppressWarnings("squid:ClassVariableVisibilityCheck")
	public String pagetype;
	@SuppressWarnings("squid:ClassVariableVisibilityCheck")
	public String siteSection;
	@SuppressWarnings("squid:ClassVariableVisibilityCheck")
	public String siteSubSection;
	private final Logger logger = LoggerFactory.getLogger(this.getClass());

	@OSGiService
	ResourceHelper resourceHelper;

	@Self
	private SlingHttpServletRequest request;

	@Inject
	PageManager pageManager;
	@PostConstruct
	public void activate() {

		try {
			ResourceResolver resourceResolver = null;
			resourceResolver = resourceHelper.getResourceResolver();
			String path=request.getPathInfo().replace(".html","");
			Node mainpage=resourceResolver.getResource(path).adaptTo(Node.class);
			Node node=mainpage.getNode(JcrConstants.JCR_CONTENT);
			if(node.hasProperty(JcrConstants.JCR_TITLE))
			{
				node.getProperty(JcrConstants.JCR_TITLE).getString();
				name=node.getProperty(JcrConstants.JCR_TITLE).getString();
			}

			if(mainpage.getParent().getParent().getPath()!=null)
			{
				String spath=mainpage.getParent().getParent().getPath();
				String y[]= spath.split("/");
				siteSection=y[y.length-1];
				if(mainpage.getPath().equals("/content/ifliwebsite/in/en")){
					siteSection="Home";
					name="Home";
				}
				if(siteSection.equals("en")){
					siteSection="Home";
				}
			}
			Page currentPage = pageManager.getContainingPage(path);
			if(mainpage.getParent().getPath()!=null){
				if (currentPage.getAbsoluteParent(4) == null) {
					siteSection = "";
				} else {
					siteSection = currentPage.getAbsoluteParent(4).getName();
				}
				if (currentPage.getAbsoluteParent(5) == null) {
					siteSubSection = "";
				} else {
					siteSubSection = currentPage.getAbsoluteParent(5).getName();
				}
//				String spath=mainpage.getParent().getPath();
//				String y[]= spath.split("/");
//				siteSubSection=y[y.length-1];
//				if(mainpage.getPath().equals("/content/ifliwebsite/in/en")){
//					siteSubSection="";
//				}
			}

			if(siteSubSection.equals("en")){
				siteSubSection="";
				siteSection="Home";
			}

			if(node.hasProperty(NameConstants.NN_TEMPLATE)){
					String temptype=node.getProperty(NameConstants.NN_TEMPLATE).getString().replace("/conf/ifliwebsite/settings/wcm/templates/","");
					pagetype=temptype;
			}else {
				pagetype="others";
			}

		} catch (AccessDeniedException e) {
			logger.error("AccessDeniedException :",e.getMessage());
		} catch (LoginException e) {
			logger.error("LoginException :",e.getMessage());
		} catch (ValueFormatException e) {
			logger.error("ValueFormatException :",e.getMessage());
		} catch (PathNotFoundException e) {
			logger.error("PathNotFoundException :",e.getMessage());
		} catch (ItemNotFoundException e) {
			logger.error("ItemNotFoundException :",e.getMessage());
		} catch (RepositoryException e) {
			logger.error("RepositoryException :",e.getMessage());
		}catch (Exception e){
			logger.error("Exception :",e.getMessage());
		}
	}

}

