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

			//Map<String, List<Object>> groupedMap = groupItems(objectList);
			mainMap.putAll(groupItems(objectList));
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
				Node currentNode = nodeIterator.nextNode();
				if (searchpath.equalsIgnoreCase(currentNode.getPath().replace("/jcr:content",""))){
					if (nodeIterator.hasNext()){
						flag = true;
					}
				}else {
					if (!flag){
						prevNode = currentNode;
					}else {
						if (nextNode == null){
							nextNode = currentNode;
						}
					}
				}
				if(prevNode == null){
					if(!nodeIterator.hasNext()){
						prevNode = currentNode;
					}
				}

			}
			if (!flag){
				NodeIterator nodeIterator1 = queryResult.getNodes();
				nextNode = nodeIterator1.nextNode();
			}
			if (Objects.nonNull(prevNode)){
				if (!prevNode.getPath().toString().equals(searchpath+"/"+ JcrConstants.JCR_CONTENT)){
					Map<String, String> prevtitle = new HashMap<>();
					String title=recursivelySearchNodes(prevNode, "ifliwebsite/components/accidental-death-benefit/accidental-death-benefit");
					prevtitle.put("title",title);
					prevtitle.put("url",prevNode.getParent().getPath());
					newobjectList.add(prevtitle);
				}
			}
			if (Objects.nonNull(nextNode)){
				if (!nextNode.getPath().toString().equals(searchpath+"/"+ JcrConstants.JCR_CONTENT)){
					Map<String, String> nexttile = new HashMap<>();
					String ntitle=recursivelySearchNodes(nextNode, "ifliwebsite/components/accidental-death-benefit/accidental-death-benefit");
					nexttile.put("title",ntitle);
					nexttile.put("url",nextNode.getParent().getPath());
					newobjectList.add(nexttile);
				}
			}
			//objectList.add(newobjectList);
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
	public static Map<String, List<Object>> groupItems(List<Object> itemList) {
		Map<String, List<Object>> groupedItems = new LinkedHashMap<>();
		for (Object item : itemList) {
			Map<String, String> itemMap = (Map<String, String>) item;
			String title = itemMap.get("title");
			String firstLetter = title.substring(3, 4).toUpperCase(); // Assuming title starts with "<p>"
			groupedItems.putIfAbsent(firstLetter, new ArrayList<>());
			groupedItems.get(firstLetter).add(item);
		}
		return groupedItems;
	}
}
