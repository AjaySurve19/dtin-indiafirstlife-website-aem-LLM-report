package com.ifli.website.core.services.impl;
import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.dam.api.Asset;
import com.day.cq.dam.api.AssetManager;
import com.ifli.website.core.services.IflWebsiteConfigService;
import com.ifli.website.core.services.PdfSitemapService;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.jackrabbit.commons.JcrUtils;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.jcr.resource.api.JcrResourceConstants;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.*;
import javax.jcr.query.InvalidQueryException;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;
import java.io.ByteArrayInputStream;
import java.io.InputStream;
import java.io.UnsupportedEncodingException;
import java.time.ZoneOffset;
import java.util.Calendar;
import java.util.HashMap;
import java.util.Map;
import java.util.Objects;

@SuppressWarnings({"squid:S2221","squid:CallToDeprecatedMethod"})
@Component(service = PdfSitemapService.class,immediate = true)
public class IFLPdfSitemapGenerator implements PdfSitemapService {

	@Reference
	transient ResourceHelper resourceHelper;
	StringBuilder xmlStringBuffer;
	private Map<String, Boolean> urlMap;
	private final Logger logger = LoggerFactory.getLogger(IFLPdfSitemapGenerator.class);

	@Reference
	IflWebsiteConfigService iflWebsiteConfigService;
	@Override
	public boolean createdPdfSitemap(String resourcePath, String category) {
		ResourceResolver resourceResolver = null;
		Session session = null;
		urlMap=new HashMap<>();
		xmlStringBuffer = new StringBuilder();
		try {
			logger.info("Inside createdPdfSitemap method:");

			xmlStringBuffer.append("<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>");
			xmlStringBuffer.append("<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">");

			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);

			/**Query Generation to identify pages Start**/
			QueryManager pagequeryManager = session.getWorkspace().getQueryManager();
			StringBuffer pagestringBuffer = new StringBuffer();
			pagestringBuffer.append("SELECT * FROM [dam:Asset] AS s WHERE ISDESCENDANTNODE([/content/dam/ifliwebsite/in/en]) AND NAME(s)  LIKE '%.pdf'  order by LENGTH(s.[jcr:path]) asc");
			logger.debug("Page stringBuffer " + pagestringBuffer.toString());
			logger.info("Page stringBuffer " + pagestringBuffer.toString());
			Query pagequery = pagequeryManager.createQuery(pagestringBuffer.toString(),Query.JCR_SQL2);
			QueryResult pagequeryResult = pagequery.execute();
			/**Query Generation to identify pages End**/
			NodeIterator nodeIterator = pagequeryResult.getNodes();
			logger.debug("Number of Pages:"+nodeIterator.getSize());
			logger.info("Number of Pages:"+nodeIterator.getSize());
			while (nodeIterator.hasNext()){
				try {
					Node node = nodeIterator.nextNode();
					//Node pdf=node.getNode("jcr:content");
					//if(pdf.hasProperty("cq:lastReplicationAction") && pdf.getProperty("cq:lastReplicationAction").equals("Activate")){
						Resource folderResource = resourceResolver.getResource(node.getPath());
						processAsset(folderResource);

					//}

				}catch (Exception e){
					logger.error("Inside while loop : "+e.getMessage());
				}
			}
			xmlStringBuffer.append("</urlset>");
			byte[] bytes = xmlStringBuffer.toString().getBytes();
			InputStream inputStream = new ByteArrayInputStream(bytes);
			AssetManager assetManager = resourceResolver.adaptTo(AssetManager.class);
			Asset imageAsset = assetManager.createAsset("/content/dam/ifliwebsite/sitemap/pdf-sitemap.xml",inputStream, "", true);

			session.save();
			logger.info("Update Sitemap");
			return  true;
		} catch (AccessDeniedException exception) {
			logger.error("AccessDeniedException Ex:" +exception);
		} catch (InvalidQueryException exception) {
			logger.error("InvalidQueryException Ex:" +exception);
		} catch (ItemNotFoundException exception) {
			logger.error("ItemNotFoundException Ex:" +exception);
		} catch (RepositoryException exception) {
			logger.error("RepositoryException Ex:" +exception);
		} catch (LoginException e) {
			logger.error("LoginException Ex :"+e);
		} finally {
			if (Objects.nonNull(resourceResolver)&& resourceResolver.isLive()){
				resourceResolver.close();
			}
		}
		return false;
	}

	public void findPDFAssets(String path,ResourceResolver resourceResolver) {
		Resource folderResource = resourceResolver.getResource(path);
		if (folderResource != null) {
			if(folderResource.isResourceType(JcrResourceConstants.NT_SLING_FOLDER) || folderResource.isResourceType(JcrResourceConstants.NT_SLING_ORDERED_FOLDER)){
				processFolder(folderResource);
			}else {
				processAsset(folderResource);
			}
		} else {
			logger.warn("Resource at path {} is not a sling:Folder.", path);
		}
	}
	private void processFolder(Resource folderResource) {
		Iterable<Resource> children = folderResource.getChildren();
		for (Resource child : children) {
			if (child.isResourceType(JcrResourceConstants.NT_SLING_FOLDER) || child.isResourceType(JcrResourceConstants.NT_SLING_ORDERED_FOLDER)) {
				// Recursive call to process sub-folder
				processFolder(child);
			} else {
				processAsset(child);
			}
		}
	}
	private void processAsset(Resource assetResource) {
		Asset asset = assetResource.adaptTo(Asset.class);
		if (asset != null && "application/pdf".equals(asset.getMimeType())) {
			long lastModifiedTimestamp = asset.getLastModified();
			Calendar lastModified = Calendar.getInstance();
			lastModified.setTimeInMillis(lastModifiedTimestamp);
			if (!urlMap.containsKey((asset.getPath().toString()))) {
				xmlStringBuffer.append(" <url>");
				xmlStringBuffer.append("<loc>").append(iflWebsiteConfigService.getConfig().get("websiteDomain")).append(asset.getPath()).append("</loc>");
				xmlStringBuffer.append("<lastmod>").append(lastModified.toInstant()).append("</lastmod>");
				xmlStringBuffer.append("<changefreq>Monthly</changefreq>");
				xmlStringBuffer.append("<priority>0.5</priority>");
				xmlStringBuffer.append("</url>");
				urlMap.put(asset.getPath(),true);
			}
		}
	}


}
