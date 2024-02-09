	package com.ifli.website.core.services.impl;

	import com.ifli.website.core.constants.UserManagementConstants;
	import com.ifli.website.core.models.services.PodcastDetailsModelService;
	import org.apache.sling.api.resource.LoginException;
	import org.apache.sling.api.resource.ResourceResolver;
	import org.apache.sling.api.resource.ResourceResolverFactory;
	import org.osgi.service.component.annotations.Component;
	import org.slf4j.Logger;
	import org.slf4j.LoggerFactory;

	import javax.jcr.*;
	import javax.jcr.query.Query;
	import javax.jcr.query.QueryManager;
	import javax.jcr.query.QueryResult;
	import java.text.ParseException;
	import java.text.SimpleDateFormat;
	import java.util.*;
	import java.util.stream.Collectors;

	@Component(service = PodcastDetailsModelService.class,immediate = true)
	public class PodcastDetailImpl implements PodcastDetailsModelService {

		private static final Logger LOGGER = LoggerFactory.getLogger(PodcastDetailImpl.class);

		private Logger logger = LoggerFactory.getLogger(this.getClass());
		@Override
		public Map<String, List<Object>> getPodcastDetails(ResourceResolverFactory resourceResolverFactory, String podcastcount, String identifier, String pagepath,String currentPage) {
			Map<String, List<Object>> mainMap=new LinkedHashMap<>();
			ResourceResolver resourceResolver=null;
			Session session=null;
			try {

					List<Object> objectList = new ArrayList<>();
					Map<String, Object> map = new HashMap<>();
					map.put(ResourceResolverFactory.SUBSERVICE, UserManagementConstants.SUB_SERVICE);
					LOGGER.error("SERVICE MAP {}",map);
					resourceResolver = resourceResolverFactory.getServiceResourceResolver(map);
					LOGGER.error("Resource Resolver"+resourceResolver.toString());
					session = resourceResolver.adaptTo(Session.class);
					LOGGER.error("Session "+session);
					QueryManager queryManager = session.getWorkspace().getQueryManager();
					StringBuffer stringBuffer = new StringBuffer();
					stringBuffer.append("SELECT * FROM [cq:PageContent] AS s WHERE ISDESCENDANTNODE([" + pagepath.trim() + "])");
					stringBuffer.append("and s.[cq:template] in ('/conf/ifliwebsite/settings/wcm/templates/podcast-detail-page')");
					stringBuffer.append("ORDER BY s.[podcastdate] desc");

					LOGGER.error("Query of Blog Details {}",stringBuffer);
					Query query = queryManager.createQuery(stringBuffer.toString(), Query.JCR_SQL2);
					int queryLimit = 1;
					QueryResult queryResult = query.execute();
					NodeIterator nodeIterator = queryResult.getNodes();
					while (nodeIterator.hasNext()) {
						Map<String, String> podcastDetail = new HashMap<>();

							Node node = nodeIterator.nextNode();
							StringBuffer viewcount=new StringBuffer();
							viewcount.append("SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE([/content/ifliwebsite/in/counts])");
							viewcount.append("AND s.[pagePath]='"+node.getPath().replace("/jcr:content","")+"'");
							Query viewquery = queryManager.createQuery(viewcount.toString(), Query.JCR_SQL2);
							QueryResult viewqueryResult = viewquery.execute();
							NodeIterator viewnodeIterator = viewqueryResult.getNodes();
							while (viewnodeIterator.hasNext()) {
								Node viewnode = viewnodeIterator.nextNode();
								if(viewnode.hasProperty("viewcount")){
									podcastDetail.put("viewcount",viewnode.getProperty("viewcount").getString());
								}
							}
							PropertyIterator propertyIterator=node.getProperties();
							while (propertyIterator.hasNext()) {
								Property property = propertyIterator.nextProperty();
								if (property.getName().contains("pod") || property.getName().contains("viewcount")) {
									if (!property.isMultiple()) {
										if(property.getName().contains("date")){
											podcastDetail.put(property.getName(),dateConversion(property.getValue().getString()));
										}else {
											podcastDetail.put(property.getName(), property.getValue().getString());
										}
									}
								}
							}
							podcastDetail.put("url",node.getPath().toString().replace("/jcr:content",""));
							if (Objects.equals(podcastcount, "")) {
								objectList.add(podcastDetail);
							} else if (queryLimit <= Integer.parseInt(podcastcount)) {
								objectList.add(podcastDetail);
								queryLimit++;
							}

						}

					if(identifier.equals("previous")) {
							objectList.sort(Comparator.comparing(o -> {
								String episode = ((Map<String, String>) o).get("podcastepisode");
								return Integer.parseInt(episode.substring("#Episode ".length()));
							}).reversed());
						int precount=1;
						Iterator<Object> iterator = objectList.iterator();
						boolean flag = false;
						while (iterator.hasNext()) {
							Object obj = iterator.next();
							if (obj instanceof Map) {
								Map<String, String> podcastDetail = (Map<String, String>) obj;

								// Access and use values from the map
								String episodeUrl = podcastDetail.get("url");
								if (flag==false) {
									iterator.remove(); // Remove the current item safely
								} else if (flag==true && precount > 3) {
									iterator.remove(); // Remove the current item safely
								}
								if(flag==true){
									precount++;
								}
								if (episodeUrl.equalsIgnoreCase(currentPage)) {
									flag = true;
								}
							}
						}

					}
					mainMap.put("podcast", objectList);

			} catch (LoginException | RepositoryException e) {
				LOGGER.error("Error in Blog Model Impl{}", e.getMessage());
			}finally {
				if (resourceResolver.isLive() && resourceResolver!=null){
					resourceResolver.close();
				}
				if (session.isLive() && session!=null){
					session.logout();
				}
			}
			return mainMap;
		}
		public String dateConversion(String date){
			// Input date string
			String inputDateStr = date;

			// Create a SimpleDateFormat object for parsing the input date
			SimpleDateFormat outputDateFormat = new SimpleDateFormat("dd MMM yyyy");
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
	}
