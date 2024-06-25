package com.ifli.website.core.services.impl;
import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.dam.api.Asset;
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
import java.time.ZoneOffset;
import java.util.Calendar;
import java.util.HashMap;
import java.util.Map;
import java.util.Objects;

@Component(service = PdfSitemapService.class,immediate = true)
public class IFLPdfSitemapGenerator implements PdfSitemapService {

	@Reference
	transient ResourceHelper resourceHelper;
	StringBuilder xmlStringBuffer;
	private Map<String, Boolean> urlMap;


	@Reference
	IflWebsiteConfigService iflWebsiteConfigService;
	private transient  final Logger logger = LoggerFactory.getLogger(this.getClass());
	@Override
	public boolean createdPdfSitemap(String resourcePath, String category) {
		ResourceResolver resourceResolver = null;
		Session session = null;
		urlMap=new HashMap<>();
		xmlStringBuffer = new StringBuilder();
		try {

			xmlStringBuffer.append("<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>");
			xmlStringBuffer.append("<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">");

			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);

			/**Query Generation to identify pages Start**/
			QueryManager pagequeryManager = session.getWorkspace().getQueryManager();
			StringBuffer pagestringBuffer = new StringBuffer();
			pagestringBuffer.append("SELECT * FROM [cq:PageContent] AS s WHERE ISDESCENDANTNODE([/content/ifliwebsite/in/en/download-forms])AND (NOT s.[cq:robotsTags]='nofollow' AND NOT s.[cq:robotsTags]='noindex')  AND (NOT s.[cq:lastReplicationAction]='Deactivate' OR s.[cq:lastReplicationAction] is null) order by LENGTH(s.[jcr:path]) asc");
			logger.debug("Page stringBuffer " + pagestringBuffer.toString());
			Query pagequery = pagequeryManager.createQuery(pagestringBuffer.toString(),Query.JCR_SQL2);
			QueryResult pagequeryResult = pagequery.execute();
			/**Query Generation to identify pages End**/
			NodeIterator nodeIterator = pagequeryResult.getNodes();
			logger.debug("Number of Pages:"+nodeIterator.getSize());
			while (nodeIterator.hasNext()){
				try {
					/**Query Generation to identify DAM path on pageStart**/
					QueryManager pdfqueryManager = session.getWorkspace().getQueryManager();
					Node node = nodeIterator.nextNode();
					StringBuffer pdfstringBuffer = new StringBuffer();
					pdfstringBuffer.append("SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE([" +node.getPath() + "]) AND  (CONTAINS(s.*, '/content/dam/ifliwebsite')) order by LENGTH(s.[jcr:path]) asc");
					logger.debug("PDF stringBuffer " + pdfstringBuffer.toString());
					Query imagequery = pdfqueryManager.createQuery(pdfstringBuffer.toString(), Query.JCR_SQL2);
					QueryResult pdfqueryResult = imagequery.execute();
					NodeIterator pdfnodeIterator = pdfqueryResult.getNodes();
					/**Query Generation to identify DAM path on pageStart**/
					while (pdfnodeIterator.hasNext()) {

						Node pdfnode = pdfnodeIterator.nextNode();
						PropertyIterator propertyIterator = pdfnode.getProperties();

						while (propertyIterator.hasNext()) {
							Property property = propertyIterator.nextProperty();


							if (!property.isMultiple()) {
								if (property.getValue().getString().contains("/content/dam/ifliwebsite/")){
									String pdf=property.getValue().getString();
									logger.debug("Path of : "+pdf);

									Resource resource=resourceResolver.getResource(property.getValue().getString());
									if(resource!=null) {
										Node n=resourceResolver.getResource(property.getValue().getString()).adaptTo(Node.class);

										if (n.getPrimaryNodeType().isNodeType(JcrResourceConstants.NT_SLING_FOLDER)) {
											findPDFAssets(n.getPath(),resourceResolver);
										} else {
											Asset asset = resourceResolver.getResource(property.getValue().getString()).adaptTo(Asset.class);
											if(asset!=null){
												if (asset.getMimeType().equals("application/pdf")) {
													long lastModifiedTimestamp = asset.getLastModified();
													Calendar lastModified = Calendar.getInstance();
													lastModified.setTimeInMillis(lastModifiedTimestamp);
													if (!urlMap.containsKey((asset.getPath().toString()))) {
														xmlStringBuffer.append(" <url>");
														xmlStringBuffer.append("<loc>").append(iflWebsiteConfigService.getConfig().get("websiteDomain")).append(asset.getPath()).append("</loc>");
														xmlStringBuffer.append("<lastmod>").append(lastModified.toInstant().atZone(ZoneOffset.UTC).toInstant()).append("</lastmod>");
														xmlStringBuffer.append("<changefreq>Monthly</changefreq>");
														xmlStringBuffer.append("<priority>0.5</priority>");
														xmlStringBuffer.append("</url>");
														urlMap.put(asset.getPath(),true);
													}
												}
											}
										}
									}
								}
							}

						}

					}
				}catch (Exception e){}
			}
			xmlStringBuffer.append("</urlset>");
			Node imagexmlnode= JcrUtils.getOrCreateByPath(resourcePath, JcrConstants.NT_UNSTRUCTURED,session);
			if(imagexmlnode.hasProperty("xmlList")){
				imagexmlnode.getProperty("xmlList").setValue("");
				imagexmlnode.getProperty("xmlList").setValue(xmlStringBuffer.toString());
			}else {
				imagexmlnode.setProperty("xmlList",xmlStringBuffer.toString());
			}
			session.save();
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
		}finally {
			if (resourceResolver.isLive() && resourceResolver!=null){
				resourceResolver.close();
			}
		}
		return false;
	}

	public void findPDFAssets(String path,ResourceResolver resourceResolver) {
		Resource folderResource = resourceResolver.getResource(path);
		if (folderResource != null) {
			if(folderResource.isResourceType("sling:Folder") || folderResource.isResourceType("sling:OrderedFolder")){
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
			if (child.isResourceType("sling:Folder") || child.isResourceType("sling:OrderedFolder")) {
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
