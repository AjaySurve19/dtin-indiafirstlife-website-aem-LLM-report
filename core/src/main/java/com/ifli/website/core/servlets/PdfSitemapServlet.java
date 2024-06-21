package com.ifli.website.core.servlets;

import com.ifli.website.core.services.PdfSitemapService;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.Node;
import javax.jcr.RepositoryException;
import javax.servlet.Servlet;
import javax.servlet.ServletException;
import java.io.IOException;
import java.io.PrintWriter;
import java.text.SimpleDateFormat;
import java.util.Date;

@Component(service = Servlet.class, property = {
		Constants.SERVICE_DESCRIPTION + "=IFL PDF Sitemap Endpoint Servlet",
		"sling.servlet.methods=" + HttpConstants.METHOD_GET, "sling.servlet.methods=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes=" + "/apps/ifl/pdfRenderSitemap", "sling.servlet.extensions=" + "xml" })
public class PdfSitemapServlet  extends SlingAllMethodsServlet {

	@Reference
	ResourceHelper resourceHelper;
	@Reference
	PdfSitemapService pdfSitemapService;
	private transient  final Logger logger = LoggerFactory.getLogger(this.getClass());

	@Override
	protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServletException, IOException {
		ResourceResolver resourceResolver;
		String xmlStringBuffer = "";
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			Node imagedatanode = resourceResolver.getResource("/content/ifliwebsite/in/pdfdatasitemap")
					.adaptTo(Node.class);
			if (imagedatanode != null) {
				if (imagedatanode.hasProperty("xmlList")) {
					xmlStringBuffer = imagedatanode.getProperty("xmlList").getString();
				}
			else {
				boolean resultImages = pdfSitemapService
						.createdImageSitemap("/content/ifliwebsite/in/pdfdatasitemap", "pdf");
					if (resultImages == true) {
					logger.debug("Updated Images Sitemap Successful" + " Date : "
							+ new SimpleDateFormat("dd-MM-yyyy").format(new Date()));
					imagedatanode = resourceResolver.getResource("/content/ifliwebsite/in/en/pdfdatasitemap")
							.adaptTo(Node.class);
					if (imagedatanode != null) {
						if (imagedatanode.hasProperty("xmlList")) {
							xmlStringBuffer = imagedatanode.getProperty("xmlList").getString();
						}
					}
				} else {
					logger.debug("FAILURE IN Updation of Sitemap");
				}}
			}
		} catch (LoginException e) {
			throw new RuntimeException(e);
		} catch (RepositoryException e) {
			throw new RuntimeException(e);
		}

		PrintWriter out = response.getWriter();
		response.setContentType("application/xml");
		logger.debug("Image Sitemap Generated:" + xmlStringBuffer);
		out.println(xmlStringBuffer);
	}
}
