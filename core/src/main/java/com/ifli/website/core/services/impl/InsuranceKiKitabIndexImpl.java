package com.ifli.website.core.services.impl;

import com.day.cq.commons.jcr.JcrConstants;
import com.ifli.website.core.constants.UserManagementConstants;
import com.ifli.website.core.models.services.InsuranceKiKitabIndexModelService;
import com.ifli.website.core.models.services.PodcastDetailsModelService;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.api.resource.*;
import org.apache.sling.jcr.resource.api.JcrResourceConstants;
import org.osgi.service.component.annotations.Component;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.query.InvalidQueryException;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;
import java.text.Collator;
import java.util.*;

@Component(service = InsuranceKiKitabIndexModelService.class,immediate = true)
public class InsuranceKiKitabIndexImpl implements InsuranceKiKitabIndexModelService {
	private static final Logger LOGGER = LoggerFactory.getLogger(InsuranceKiKitabIndexImpl.class);

	@Override
	public Map<String, List<Object>> getIndexPageData(String currentPage, ResourceResolverFactory resResolverFactory) {
		Map<String, List<Object>> mainMap=new LinkedHashMap<>();
		ResourceResolver resourceResolver=null;
		Session session=null;
		try {

			List<Object> objectList = new ArrayList<>();
			Map<String, Object> map = new HashMap<>();
			map.put(ResourceResolverFactory.SUBSERVICE, UserManagementConstants.SUB_SERVICE);
			LOGGER.debug("SERVICE MAP {}", map);
			resourceResolver = resResolverFactory.getServiceResourceResolver(map);
			LOGGER.debug("Resource Resolver" + resourceResolver.toString());
			session = resourceResolver.adaptTo(Session.class);
			LOGGER.debug("Session " + session);
			QueryManager queryManager = session.getWorkspace().getQueryManager();
			StringBuffer stringBuffer = new StringBuffer();
			stringBuffer.append("SELECT * FROM [cq:PageContent] AS s WHERE ISDESCENDANTNODE([" + currentPage.trim() + "])");
			stringBuffer.append("AND NOT s.[jcr:path] Like '"+currentPage+"/"+ JcrConstants.JCR_CONTENT+"' ");
			stringBuffer.append("ORDER BY s.[jcr:title] asc");

			LOGGER.debug("Query of Insurance Ki Kitab Index Details {}", stringBuffer);
			Query query = queryManager.createQuery(stringBuffer.toString(), Query.JCR_SQL2);
			QueryResult queryResult = query.execute();
			NodeIterator nodeIterator = queryResult.getNodes();
			while (nodeIterator.hasNext()) {
				Map<String, String> titles = new HashMap<>();
				Node node = nodeIterator.nextNode();
				String title=recursivelySearchNodes(node, "ifliwebsite/components/accidental-death-benefit/accidental-death-benefit");
				titles.put("title",title);
				titles.put("url",node.getParent().getPath());
				objectList.add(titles);

			}

			if(currentPage.contains("/hi/")){
				// Sort the list based on keys using Collator for Hindi alphabetical order
				Collator collator = Collator.getInstance(new Locale("hi"));
				Collections.sort(objectList, (o1, o2) -> {
					String title1 = ((Map<String, String>) o1).get("title");
					String title2 = ((Map<String, String>) o2).get("title");
					return collator.compare(title1, title2);
				});
				List<Map.Entry<String, List<Object>>> entries = new ArrayList<>(groupItems(objectList).entrySet());

				entries.sort((entry1, entry2) -> collator.compare(entry1.getKey(), entry2.getKey()));
				Map<String, List<Object>> sortedMap = new LinkedHashMap<>();
				for (Map.Entry<String, List<Object>> entry : entries) {
					sortedMap.put(entry.getKey(), entry.getValue());
				}
				mainMap.putAll(sortedMap);
			}else {
				Collator collator = Collator.getInstance(new Locale("en"));
				Collections.sort(objectList, (o1, o2) -> {
					String title1 = ((Map<String, String>) o1).get("title");
					String title2 = ((Map<String, String>) o2).get("title");
					return collator.compare(title1, title2);
				});
				List<Map.Entry<String, List<Object>>> entries = new ArrayList<>(groupItems(objectList).entrySet());

				entries.sort((entry1, entry2) -> collator.compare(entry1.getKey(), entry2.getKey()));
				Map<String, List<Object>> sortedMap = new LinkedHashMap<>();
				for (Map.Entry<String, List<Object>> entry : entries) {
					sortedMap.put(entry.getKey(), entry.getValue());
				}
				mainMap.putAll(groupItems(objectList));
			}
		}
		catch (LoginException e) {
			LOGGER.error("Login Exception"+e.getMessage());
		} catch (InvalidQueryException e) {
			LOGGER.error("InvalidQueryException Exception"+e.getMessage());
		} catch (RepositoryException e) {
			LOGGER.error("RepositoryException Exception"+e.getMessage());
		}finally {
			if (resourceResolver != null) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
		return mainMap;
	}

	@Override
	public Map<String, List<Object>> getRelatedData(String basepage,String currentpage, ResourceResolverFactory resResolverFactory) {
		Map<String, List<Object>> mainMap=new LinkedHashMap<>();
		ResourceResolver resourceResolver=null;
		Session session=null;
		try {

			List<Object> objectList = new ArrayList<>();
			Map<String, Object> map = new HashMap<>();
			map.put(ResourceResolverFactory.SUBSERVICE, UserManagementConstants.SUB_SERVICE);
			LOGGER.debug("SERVICE MAP {}", map);
			resourceResolver = resResolverFactory.getServiceResourceResolver(map);
			LOGGER.debug("Resource Resolver" + resourceResolver.toString());
			session = resourceResolver.adaptTo(Session.class);
			LOGGER.debug("Session " + session);
			QueryManager queryManager = session.getWorkspace().getQueryManager();
			StringBuffer stringBuffer = new StringBuffer();
			stringBuffer.append("SELECT * FROM [cq:PageContent] AS s WHERE ISDESCENDANTNODE([" + basepage.trim() + "])");
			stringBuffer.append("AND NOT s.[jcr:path] Like '"+basepage+"/"+ JcrConstants.JCR_CONTENT+"' ");
			stringBuffer.append("ORDER BY s.[jcr:title] asc");

			LOGGER.debug("Query of Insurance Ki Kitab Index Details {}", stringBuffer);
			Query query = queryManager.createQuery(stringBuffer.toString(), Query.JCR_SQL2);
			QueryResult queryResult = query.execute();
			NodeIterator nodeIterator = queryResult.getNodes();
			boolean pageequals=false;
			while (nodeIterator.hasNext()) {
				Map<String, String> titles = new HashMap<>();
				Node node = nodeIterator.nextNode();
				String title=recursivelySearchNodes(node, "ifliwebsite/components/accidental-death-benefit/accidental-death-benefit");
				titles.put("title",title);
				titles.put("featuredimage",node.getNode("root").getNode("container").getNode("container").getNode("accidental_death_ben").getProperty("benefitgif").getString());
				titles.put("url",node.getParent().getPath());
				objectList.add(titles);

			}

			int relatedcount=0;
			Map<String, List<Object>> groupedItems = groupItems(objectList);
			List<Object> pageList = new ArrayList<>();
			for (Map.Entry<String, List<Object>> entry : groupedItems.entrySet()) {
				List<Object> items = entry.getValue();

				for (Object item : items) {
					if (item instanceof Map) {
						Map<String, String> itemMap = (Map<String, String>) item;
						if(pageequals==true && relatedcount < 3){
							pageList.add(itemMap);
							relatedcount++;
						}
						if (itemMap.containsKey("url") && itemMap.get("url").equals(currentpage)) {
							pageequals=true;
						}

					}
				}
			}

			if(pageList.size() < 3){
				for (Map.Entry<String, List<Object>> entry : groupedItems.entrySet()) {
					List<Object> items = entry.getValue();
					for (Object item : items) {
						if(pageList.size() < 3){
						if (item instanceof Map) {
							Map<String, String> itemMap = (Map<String, String>) item;
								pageList.add(itemMap);
							}
						}
					}
				}
			}

			mainMap.putAll(groupItems(pageList));
		}
		catch (LoginException e) {
			LOGGER.error("Login Exception"+e.getMessage());
		} catch (InvalidQueryException e) {
			LOGGER.error("InvalidQueryException Exception"+e.getMessage());
		} catch (RepositoryException e) {
			LOGGER.error("RepositoryException"+e.getMessage());
		}finally {
			if (resourceResolver != null) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
		return mainMap;
	}

	@Override
	public List<Object> getGalleryPrevNextModel(String searchpath,String basepage, ResourceResolverFactory resResolverFactory) {
		ResourceResolver resourceResolver = null;
		Session session = null;
		List<Object> newobjectList=null;
		try {

			//objectList = new ArrayList<>();
			Map<String, Object> map = new HashMap<>();
			List<Object> objectList = new ArrayList<>();
			map.put(ResourceResolverFactory.SUBSERVICE, UserManagementConstants.SUB_SERVICE);
			LOGGER.debug("SERVICE MAP {}", map);
			resourceResolver = resResolverFactory.getServiceResourceResolver(map);
			LOGGER.debug("Resource Resolver" + resourceResolver.toString());
			session = resourceResolver.adaptTo(Session.class);
			LOGGER.debug("Session " + session);
			QueryManager queryManager = session.getWorkspace().getQueryManager();
			StringBuffer stringBuffer = new StringBuffer();
			stringBuffer.append("SELECT * FROM [cq:PageContent] AS s WHERE ISDESCENDANTNODE(["+basepage+"])");
			stringBuffer.append("AND NOT s.[jcr:path] Like '"+basepage+"/"+JcrConstants.JCR_CONTENT + "' ");
			stringBuffer.append("ORDER BY s.[jcr:title] asc");

			LOGGER.debug("Query of Insurance Ki Kitab Index Details {}", stringBuffer);
			Query query = queryManager.createQuery(stringBuffer.toString(), Query.JCR_SQL2);
			QueryResult queryResult = query.execute();
			NodeIterator nodeIterator = queryResult.getNodes();
			Node nextNode = null;
			Node prevNode = null;
			boolean flag = false;
			 newobjectList=new ArrayList<>();
			while (nodeIterator.hasNext()) {
				Map<String, String> titles = new HashMap<>();
				Node node = nodeIterator.nextNode();
				String title=recursivelySearchNodes(node, "ifliwebsite/components/accidental-death-benefit/accidental-death-benefit");
				titles.put("title",title);
				titles.put("url",node.getParent().getPath());
				objectList.add(titles);

			}

			if(basepage.contains("/hi/")){
				// Sort the list based on keys using Collator for Hindi alphabetical order
				Collator collator = Collator.getInstance(new Locale("hi"));
				Collections.sort(objectList, (o1, o2) -> {
					String title1 = ((Map<String, String>) o1).get("title");
					String title2 = ((Map<String, String>) o2).get("title");
					return collator.compare(title1, title2);
				});
			}else{
				Collator collator = Collator.getInstance(new Locale("en"));
				Collections.sort(objectList, (o1, o2) -> {
					String title1 = ((Map<String, String>) o1).get("title");
					String title2 = ((Map<String, String>) o2).get("title");
					return collator.compare(title1, title2);
				});
			}

			int index = -1;
			for (int i = 0; i < objectList.size(); i++) {
				Object obj = objectList.get(i);

				if (obj instanceof Map) {
					Map<?, ?> maps = (Map<?, ?>) obj;

					// Check if the map contains the 'url' key and if its value matches urlToFind
					if (maps.containsKey("url") && maps.get("url").equals(searchpath)) {
						index = i;
						break;
					}
				}
			}

			if(index!=0){
				newobjectList.add(objectList.get(index-1));
				if(index==(objectList.size()-1)){
					newobjectList.add(objectList.get(0));
				}else {
					newobjectList.add(objectList.get(index+1));
				}
			}else {
				newobjectList.add(objectList.get(objectList.size()-1));
				newobjectList.add(objectList.get(index+1));
			}


		} catch (LoginException e) {
			LOGGER.error("LoginException"+e.getMessage());
		} catch (InvalidQueryException e) {
			LOGGER.error("InvalidQueryException"+e.getMessage());
		} catch (RepositoryException e) {
			LOGGER.error("RepositoryException"+e.getMessage());
		}finally {
			if (resourceResolver != null) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
		return newobjectList;
	}

	public String recursivelySearchNodes(Node parentNode, String s) throws RepositoryException {
		String title=null;
		NodeIterator nodeIterator = parentNode.getNodes();
		// Check if the current node has the specified resource type
		// Recursively search child nodes
		while (nodeIterator.hasNext()) {
			parentNode = nodeIterator.nextNode();
			if (parentNode.hasProperty(JcrResourceConstants.SLING_RESOURCE_TYPE_PROPERTY) &&
					parentNode.getProperty(JcrResourceConstants.SLING_RESOURCE_TYPE_PROPERTY).getString().equals("ifliwebsite/components/accidental-death-benefit/accidental-death-benefit")) {

				title = parentNode.getNode("heading").getProperty("text").getString();
				break;
			} else {
				title = recursivelySearchNodes(parentNode, "ifliwebsite/components/accidental-death-benefit/accidental-death-benefit");
				if (title != null) {
					break; // Break the loop if title is not null
				}
			}

		}
		return title;
	}
	// public static Map<String, List<Object>> groupItems(List<Object> itemList) {
	// 	Map<String, List<Object>> groupedItems = new LinkedHashMap<>();
	// 	for (Object item : itemList) {
	// 		Map<String, String> itemMap = (Map<String, String>) item;
	// 		String title = itemMap.get("title");
	// 		String firstLetter = title.substring(3, 4).toUpperCase(); // Assuming title starts with "<p>"
	// 		groupedItems.putIfAbsent(firstLetter, new ArrayList<>());
	// 		groupedItems.get(firstLetter).add(item);
	// 	}
	// 	return groupedItems;
	// }

	public static Map<String, List<Object>> groupItems(List<Object> itemList) {
		Collator collator = Collator.getInstance(Locale.ENGLISH);
		Map<String, List<Object>> groupedItems = new TreeMap<>(collator);
 
		for (Object item : itemList) {
			Map<String, String> itemMap = (Map<String, String>) item;
			String title = itemMap.get("title");
	
			if (title != null && !title.isEmpty()) {
				// Clean HTML tags and whitespace
				String cleanTitle = title.replaceAll("<[^>]*>", "").trim();
	
				if (!cleanTitle.isEmpty()) {
					char firstChar = cleanTitle.charAt(0);
					String firstLetter = Character.isLetter(firstChar)
							? String.valueOf(Character.toUpperCase(firstChar))
							: "#";
	
					groupedItems.putIfAbsent(firstLetter, new ArrayList<>());
					groupedItems.get(firstLetter).add(itemMap);
				}
			}
		}
 
  
		for (List<Object> groupList : groupedItems.values()) {
			groupList.sort((o1, o2) -> {
				String title1 = ((Map<String, String>) o1).get("title").replaceAll("<[^>]*>", "").trim();
				String title2 = ((Map<String, String>) o2).get("title").replaceAll("<[^>]*>", "").trim();
				return collator.compare(title1, title2);
			});
		}
 
   	 	return groupedItems;
	}
}
