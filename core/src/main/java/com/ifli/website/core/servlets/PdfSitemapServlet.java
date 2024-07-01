package com.ifli.website.core.servlets;

import com.day.cq.dam.api.Asset;
import com.ifli.website.core.services.PdfSitemapService;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.Resource;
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
import java.io.*;
import java.nio.charset.StandardCharsets;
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
		ResourceResolver resourceResolver = null;
		String xmlStringBuffer = "";
		try {
			resourceResolver = resourceHelper.getResourceResolver();

			if(resourceResolver.getResource("/content/dam/ifliwebsite/sitemap/pdf-sitemap.xml")==null){
				boolean resultImages = pdfSitemapService
						.createdPdfSitemap("/content/dam/ifliwebsite/sitemap/pdf-sitemap.xml", "pdf");
				logger.debug("PDF Sitemap Generated:" + resultImages+ " Date : "
						+ new SimpleDateFormat("dd-MM-yyyy").format(new Date()));
			}else {

				logger.debug("PDF Sitemap already exist in DAM Date : "
						+ new SimpleDateFormat("dd-MM-yyyy").format(new Date()));
			}
			if(resourceResolver.getResource("/content/dam/ifliwebsite/sitemap/pdf-sitemap.xml")!=null){
				Asset asset=resourceResolver.getResource("/content/dam/ifliwebsite/sitemap/pdf-sitemap.xml").adaptTo(Asset.class);
				Resource original = asset.getOriginal();
				InputStream content = original.adaptTo(InputStream.class);
				StringBuilder sb = new StringBuilder();
				String line;
				BufferedReader br = new BufferedReader(new InputStreamReader(
						content, StandardCharsets.UTF_8));

				while ((line = br.readLine()) != null) {
					sb.append(line);
				}
				PrintWriter out = response.getWriter();
				response.setContentType("application/xml");
				out.println(sb);
			}

		} catch (LoginException e) {
			logger.error("Login Exception : "+e.getMessage());
		} finally {
			if (resourceResolver.isLive() && resourceResolver!=null){
				resourceResolver.close();
			}
		}

	}
}
