package com.ifli.website.core.services.impl;

import com.adobe.cq.dam.cfm.ContentFragment;
import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.tagging.Tag;
import com.day.cq.tagging.TagManager;
import com.ifli.website.core.constants.UserManagementConstants;
import com.ifli.website.core.models.services.BlogDetailsModelService;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ResourceResolverFactory;
import org.osgi.service.component.annotations.Component;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.*;
import javax.jcr.query.InvalidQueryException;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.*;

@SuppressWarnings("squid:S2221")
@Component(service = BlogDetailsModelService.class,immediate = true)
public class BlogDetailsModelImpl implements BlogDetailsModelService {

	private Logger logger = LoggerFactory.getLogger(BlogDetailsModelImpl.class);
	@Override
	public Map<String, List<Object>> getBlogDetails(String currentPage,ResourceResolverFactory resourceResolverFactory) {
		Map<String, List<Object>> mainMap=new LinkedHashMap<>();
		ResourceResolver resourceResolver=null;
		Session session=null;
		try {

			List<Object> objectList = new ArrayList<>();
			Map<String, Object> map = new HashMap<>();
			map.put(ResourceResolverFactory.SUBSERVICE, UserManagementConstants.SUB_SERVICE);

			resourceResolver = resourceResolverFactory.getServiceResourceResolver(map);
			session = resourceResolver.adaptTo(Session.class);

			Node expnode=resourceResolver.getResource(currentPage+"/"+JcrConstants.JCR_CONTENT).adaptTo(Node.class);
			Map<String, Object> blogDetail = new HashMap<>();
			QueryManager queryManager = session.getWorkspace().getQueryManager();


			PropertyIterator propertyIterator=expnode.getProperties();
			while (propertyIterator.hasNext()) {
				Property property = propertyIterator.nextProperty();
				if (!property.getName().contains("cq:")) {
					if (!property.isMultiple()) {
						if(property.getName().contains("date")){
							blogDetail.put(property.getName(),dateConversion(property.getValue().getString()));
						}else {
							blogDetail.put(property.getName(), property.getValue().getString());
						}
					}else {
						if(property.getName().equals("cat_type")) {
							List<String> tags = new ArrayList<>();
							List<String> tagurl = new ArrayList<>();
							Value[] tagname= property.getValues();
							if (tagname != null) {
								TagManager tagManager = resourceResolver.adaptTo(TagManager.class);
								for (int i = 0, n = tagname.length; i < n; i++) {
									Tag tag = tagManager.resolve(tagname[i].toString());
									if (tag != null) {
										tags.add(tag.getTitle());
										Node cftag=resourceResolver.getResource("/content/dam/ifliwebsite/in/en/content-fragment/tagging").adaptTo(Node.class);
										if(cftag.hasNode(tag.getName())){
											ContentFragment cf=resourceResolver.getResource("/content/dam/ifliwebsite/in/en/content-fragment/tagging/"+tag.getName()).adaptTo(ContentFragment.class);
											tagurl.add(cf.getElement("pagePath").getContent().toString());
											blogDetail.put(tag.getTitle(),tagurl);
										}
									}
								}
							}

							blogDetail.put("blogtags",tags);
							StringBuffer viewcount=new StringBuffer();
							viewcount.append("SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE([/content/ifliwebsite/in/counts])");
							viewcount.append("AND s.[pagePath]='"+expnode.getPath().replace("/jcr:content","")+"'");
							Query viewquery = queryManager.createQuery(viewcount.toString(), Query.JCR_SQL2);
							QueryResult viewqueryResult = viewquery.execute();
							NodeIterator viewnodeIterator = viewqueryResult.getNodes();
							while (viewnodeIterator.hasNext()) {
								Node viewnode = viewnodeIterator.nextNode();
								if(viewnode.hasProperty("viewcount")){
									blogDetail.put("viewcount",viewnode.getProperty("viewcount").getString());
								}
							}
						}

					}
				}
			}
			objectList.add(blogDetail);
			mainMap.put("blogdetails", objectList);
			//}
		} catch (LoginException e) {
			logger.error("LoginException"+e.getMessage());
		} catch (InvalidQueryException e) {
			logger.error("InvalidQueryException"+e.getMessage());
		} catch (RepositoryException e) {
			logger.error("RepositoryException"+e.getMessage());
		}  catch (Exception e) {
			logger.error("Exception",e);
		} finally {
			resourceResolver.close();
			if(session.isLive()){
				session.logout();
			}
		}
		return mainMap;
	}

	@Override
	public Map<String, List<Object>> getListBlogDetails(String identifier, List<String> tagstype, String count, String basepagepath, boolean specificpath,String pagepath, boolean blogpage, List<String> pagetags,String blogpagepath,boolean catpage, ResourceResolverFactory resourceResolverFactory) {
		Map<String, List<Object>> mainMap=new LinkedHashMap<>();
		ResourceResolver resourceResolver=null;
		Session session=null;
		logger.info(" Inside Get all getListBlogDetails Impl{}");
		try {

			List<Object> objectList = new ArrayList<>();
			List<Object> countlist=new ArrayList<>();
			Map<String, Object> map = new HashMap<>();
			map.put(ResourceResolverFactory.SUBSERVICE, UserManagementConstants.SUB_SERVICE);

			resourceResolver = resourceResolverFactory.getServiceResourceResolver(map);
			session = resourceResolver.adaptTo(Session.class);

			QueryManager queryManager = session.getWorkspace().getQueryManager();
			StringBuffer stringBuffer = new StringBuffer();
			logger.info(" Inside Get all getListBlogDetails stringBuffer{}");
			if(specificpath==true){
				stringBuffer.append("SELECT * FROM [cq:PageContent] AS s WHERE ISDESCENDANTNODE([" + pagepath.trim()+"])");
			}else {
				if(identifier.trim().equals("Blogs")){
					stringBuffer.append("SELECT * FROM [cq:PageContent] AS s WHERE ISDESCENDANTNODE([" + basepagepath.trim()+"])");
					stringBuffer.append("AND s.[cq:template]='/conf/ifliwebsite/settings/wcm/templates/blog---detail---learn'");
				}else if(identifier.trim().equals("podcast")) {
					stringBuffer.append("SELECT * FROM [cq:PageContent] AS s WHERE ISDESCENDANTNODE([" + basepagepath.trim()+"])");
					stringBuffer.append("AND s.[cq:template]='/conf/ifliwebsite/settings/wcm/templates/podcast-detail-page'");
				}else  if(identifier.trim().equals("videos")){
					stringBuffer.append("SELECT * FROM  [dam:Asset] AS s WHERE ISDESCENDANTNODE([" + basepagepath.trim()+"])");
				}else if(identifier.trim().equals("NomineeBlogs")){
					stringBuffer.append("SELECT * FROM [cq:PageContent] AS s WHERE ISDESCENDANTNODE([" + basepagepath.trim()+"])");
					stringBuffer.append("AND s.[cq:template]='/conf/ifliwebsite/settings/wcm/templates/nominee-central-blog-template'");
				}
			}
			logger.info(" Inside Get all getListBlogDetails stringBuffer{}"+stringBuffer);
			if(blogpage==true){
				stringBuffer.append("AND NOT s.[jcr:path] Like '"+blogpagepath+"/"+ JcrConstants.JCR_CONTENT+"'");
			}
			logger.info(" Inside Get all getListBlogDetails stringBuffer{}"+stringBuffer);
			if(!identifier.trim().equals("videos")){
				logger.info(" Inside Get all getListBlogDetails Page Tags{}");
				if (Objects.nonNull(pagetags)){

					if(!pagetags.isEmpty() && pagetags.size() > 0 && !pagetags.get(0).isEmpty()){
						logger.info(" Inside Get all getListBlogDetails Page Tags{}");
						stringBuffer.append("and (");
						for (int i=0;i<pagetags.size();i++) {
							stringBuffer.append("s.[cat_type]='" + pagetags.get(i)+ "'");
							stringBuffer.append(i==(pagetags.size()-1) ? ") " : " or ");
						}
					}
				}
				logger.info(" Inside Get all getListBlogDetails Page Tags{}");
				if (Objects.nonNull(tagstype)){
					if(!tagstype.isEmpty() && tagstype.size() > 0 && !tagstype.get(0).isEmpty()){
						stringBuffer.append("and (");
						for (int i=0;i<tagstype.size();i++) {
							stringBuffer.append("s.[cat_type]='" + tagstype.get(i)+ "'");
							stringBuffer.append(i==(tagstype.size()-1) ? ") " : " or ");
						}
					}
				}
			}

			if(identifier.trim().equalsIgnoreCase("Blogs")){
				stringBuffer.append("order by s.[blog_date] desc");
			} else if(identifier.trim().equalsIgnoreCase("podcast")) {
				stringBuffer.append("order by s.[podcastdate] desc");
			} else if(identifier.trim().equalsIgnoreCase("NomineeBlogs")) {
				stringBuffer.append("order by s.[blog_date] desc");
			}
			logger.info(" Inside Get all getListBlogDetails Sort Query{}"+stringBuffer);
			int queryLimit = 1;
			logger.info("Query of Tab Name {}" + stringBuffer);
			Query query = queryManager.createQuery(stringBuffer.toString(), Query.JCR_SQL2);
			List<Object> otherpages=new ArrayList<>();
			QueryResult queryResult = query.execute();

			NodeIterator nodeIterator = queryResult.getNodes();
			countlist.add(nodeIterator.getSize());
			logger.info("Query of Tab Name Size {}" + nodeIterator.getSize());
			if(identifier.equals("videos")){
				if(specificpath){
					Map<String, Object> blogDetail = new HashMap<>();
					ContentFragment yotubecf = resourceResolver.getResource(pagepath).adaptTo(ContentFragment.class);
					blogDetail.put("blogtitle", yotubecf.getElement("title").getContent());
					blogDetail.put("blog_desc", yotubecf.getElement("description").getContent());
					blogDetail.put("blog_date", yotubecf.getElement("publishedDate").getContent());
					blogDetail.put("featuredImage", yotubecf.getElement("thumbnailImage").getContent());
					blogDetail.put("authorName", yotubecf.getElement("author").getContent());
					blogDetail.put("youtubeId", yotubecf.getElement("youtubeId").getContent());
					objectList.add(blogDetail);
					mainMap.put("details", objectList);
				}else {
					while (nodeIterator.hasNext()) {
						try {
							Map<String, Object> blogDetail = new HashMap<>();
							Node node = nodeIterator.nextNode();
							ContentFragment yotubecf = resourceResolver.getResource(node.getPath()).adaptTo(ContentFragment.class);
							blogDetail.put("blogtitle", yotubecf.getElement("title").getContent());
							blogDetail.put("blog_desc", yotubecf.getElement("description").getContent());
							blogDetail.put("blog_date", yotubecf.getElement("publishedDate").getContent());
							blogDetail.put("featuredImage", yotubecf.getElement("thumbnailImage").getContent());
							blogDetail.put("authorName", yotubecf.getElement("author").getContent());
							blogDetail.put("youtubeId", yotubecf.getElement("youtubeId").getContent());
							objectList.add(blogDetail);
						} catch (Exception e) {
							logger.error("Exception :{}", e.getMessage());
						}
					}
					Collections.sort(objectList, Comparator.comparing(obj -> parseDate(((Map<String, Object>) obj).get("blog_date").toString())).reversed());
					if (Objects.equals(count, "")) {
						mainMap.put("details", objectList);
					} else if (queryLimit <= Integer.parseInt(count)) {
						List<Object> limitobject = objectList.subList(0, Math.min(Integer.parseInt(count), objectList.size()));
						mainMap.put("details", limitobject);
					}
				}

			}else {
				try{
					while (nodeIterator.hasNext()) {

						Map<String, Object> blogDetail = new HashMap<>();
						Node node = nodeIterator.nextNode();
						logger.info("Blog Page Path" + node.getPath());
						if(Objects.nonNull(node)){
							PropertyIterator propertyIterator = node.getProperties();
							while (propertyIterator.hasNext()) {
								logger.info("Property Iterator Blog Page Path");
								Property property = propertyIterator.nextProperty();
								if (!property.getName().contains("cq:")) {
									if (!property.isMultiple()) {
										if (property.getName().contains("date")) {
											blogDetail.put(property.getName(), dateConversion(property.getValue().getString()));
										} else {
											blogDetail.put(property.getName(), property.getValue().getString());
										}
									} else {
										if (property.getName().equals("cat_type")) {
											List<String> tags = new ArrayList<>();
											List<String> tagspath = new ArrayList<>();
											List<String> tagurl = new ArrayList<>();
											Value[] tagname = property.getValues();
											if (tagname != null) {
												TagManager tagManager = resourceResolver.adaptTo(TagManager.class);
												for (int i = 0, n = tagname.length; i < n; i++) {
													logger.info("Tags Name:"+tagname[i].toString());
													Tag tag = tagManager.resolve(tagname[i].toString());
													if (tag != null) {
														logger.info("Tags Pages:");
														tags.add(tag.getTitle());
														tagspath.add(tagname[i].toString());
														Node cftag = resourceResolver.getResource("/content/dam/ifliwebsite/in/en/content-fragment/tagging").adaptTo(Node.class);
														if (cftag.hasNode(tag.getName())) {

															ContentFragment cf = resourceResolver.getResource("/content/dam/ifliwebsite/in/en/content-fragment/tagging/" + tag.getName()).adaptTo(ContentFragment.class);
															tagurl.add(cf.getElement("pagePath").getContent().toString());
															blogDetail.put(tag.getTitle(), tagurl);
														}
													}
												}
											}
											logger.info("Tags Data"+tagspath+tags);
											blogDetail.put("textTag", tagspath);
											blogDetail.put("blogtags", tags);
										}
										StringBuffer viewcount = new StringBuffer();
										viewcount.append("SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE([/content/ifliwebsite/in/counts])");
										viewcount.append("AND s.[pagePath]='" + node.getPath().replace("/jcr:content", "") + "'");
										logger.info("Query of viewcount{}" + viewcount);
										Query viewquery = queryManager.createQuery(viewcount.toString(), Query.JCR_SQL2);
										QueryResult viewqueryResult = viewquery.execute();
										NodeIterator viewnodeIterator = viewqueryResult.getNodes();
										while (viewnodeIterator.hasNext()) {
											Node viewnode = viewnodeIterator.nextNode();
											if (viewnode.hasProperty("viewcount")) {
												logger.info("Inside View Count");
												blogDetail.put("viewcount", viewnode.getProperty("viewcount").getString());
											}
										}
									}
								}
								logger.info("View Count pageurl");
								blogDetail.put("pageurl", node.getParent().getPath());
							}
						}

						if (Objects.nonNull(pagetags) && !pagetags.isEmpty() && pagetags.size() != 0) {
							@SuppressWarnings("squid:S2384")
							List<String> pageListTags = pagetags;

							if (blogDetail.containsKey("textTag")) {
								Object value = blogDetail.get("textTag");
								List<Object> textTagValues = (List<Object>) value;
								for (Object textTagValue : textTagValues) {
									if (pageListTags.contains(textTagValue)) {
										// Remove the specific value from pageListTags
										pageListTags.remove(textTagValue);
										// Add the map's entry set to tagspecificList
										if (objectList.size() <= Integer.parseInt(count)) {
											objectList.add(blogDetail);
										}
										break;
									} else {
										otherpages.add(blogDetail);
									}
								}
							}

							//objectList.add(tagspecificList);
						} else {


							if (Objects.nonNull(tagstype) && !tagstype.isEmpty() && tagstype.size() > 0 && !tagstype.get(0).isEmpty()) {
								@SuppressWarnings("squid:S2384")
								List<String> pageListTags = tagstype;
								logger.info("Page Tags");
								if (blogDetail.containsKey("textTag")) {
									Object value = blogDetail.get("textTag");
									List<Object> textTagValues = (List<Object>) value;
									for (Object textTagValue : textTagValues) {
										if (pageListTags.contains(textTagValue)) {
											// Remove the specific value from pageListTags
											pageListTags.remove(textTagValue);
											// Add the map's entry set to tagspecificList
											if (objectList.size() <= Integer.parseInt(count)) {
												objectList.add(blogDetail);
											}
											break;
										} else {
											otherpages.add(blogDetail);
										}
									}
								}

								//objectList.add(tagspecificList);
							} else {

								if (Objects.equals(count, "")) {
									objectList.add(blogDetail);
								} else if (queryLimit <= Integer.parseInt(count) && objectList.size() < Integer.parseInt(count)) {
									objectList.add(blogDetail);
									queryLimit++;
								}
							}
						}
						logger.info("Blog ObjectList:"+objectList);
						mainMap.put("details", objectList);

					}
					logger.info("Main map Details");
					if(Objects.nonNull(mainMap)){
						if(mainMap.get("details").size()!=0 && !Objects.equals(count,"") && (objectList.size()  < Integer.parseInt(count))){
							logger.info("Inside Main map");
							if(catpage==false){
								int difference=Integer.parseInt(count)-objectList.size();
								for(int i=0;i < difference;i++){
									if(otherpages.size()!=0 && otherpages !=null){
										objectList.add(otherpages.get(i));
									}
								}
								if(Objects.nonNull(objectList)){
									logger.info("Final ObjectList"+objectList);
									mainMap.put("details", objectList);
								}
							}
						}
					}
				}catch(Exception e){
					logger.error("While loop Exception"+e.getMessage().toString());
				}
				if(nodeIterator.getSize() > objectList.size()){
					mainMap.put("loadmore",countlist);
				}
			}

		} catch (LoginException e) {
			logger.error("LoginException"+e);
		} catch (InvalidQueryException e) {
			logger.error("InvalidQueryException"+e);
		} catch (RepositoryException e) {
			logger.error("RepositoryException"+e);
		} catch (Exception e) {
			logger.error("Exception",e);
		}finally {
			resourceResolver.close();
			if(session.isLive()){
				session.logout();
			}
		}
		return mainMap;
	}


	public String dateConversion(String date){
		// Input date string
		String inputDateStr = date;

		// Create a SimpleDateFormat object for parsing the input date
		SimpleDateFormat outputDateFormat = new SimpleDateFormat("dd MMM, yyyy");
		outputDateFormat.setTimeZone(TimeZone.getTimeZone("UTC"));

		// Create a SimpleDateFormat object for formatting the output date
		SimpleDateFormat inputDateFormat = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSSXXX");
		inputDateFormat.setTimeZone(TimeZone.getTimeZone("Asia/Kolkata")); // Set the desired timezone (IST)

		try {
			// Parse the input date string
			Date inputDate = inputDateFormat.parse(inputDateStr);

			// Format the parsed date into the desired output format
			String outputDateStr = outputDateFormat.format(inputDate);

			return outputDateStr;
		} catch (ParseException e) {
			SimpleDateFormat inputDateFormatUTC = new SimpleDateFormat("d-MMM-yy");
			inputDateFormatUTC.setTimeZone(TimeZone.getTimeZone("UTC"));

			try {
				Date inputDateUTC=inputDateFormatUTC.parse(inputDateStr);
				String outputDateStr = outputDateFormat.format(inputDateUTC);
				return outputDateStr;
			} catch (ParseException ex) {
				logger.error("Exception in BlogModelImpl {}",e.getMessage());
			}
		}
		return "";
	}
	public static LocalDate parseDate(String dateString) {
		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd MMM yyyy");
		return LocalDate.parse(dateString, formatter);
	}
}
