package com.ifli.website.core.models;

import com.day.cq.commons.inherit.HierarchyNodeInheritanceValueMap;
import com.day.cq.commons.inherit.InheritanceValueMap;
import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.wcm.api.Page;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.Optional;
import org.apache.sling.models.annotations.Source;
import org.osgi.resource.Resource;
import org.apache.sling.models.annotations.injectorspecific.RequestAttribute;
import org.apache.sling.models.annotations.injectorspecific.ScriptVariable;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.annotation.PostConstruct;
import javax.inject.Inject;
import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.query.InvalidQueryException;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;
import java.util.*;

@SuppressWarnings({"squid:S2221","CQRules:AMSCORE-553","squid:CallToDeprecatedMethod"})
@Model(adaptables = {SlingHttpServletRequest.class, Resource.class}, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class HrefLangModel{

	Logger logger = LoggerFactory.getLogger(getClass());


	@RequestAttribute
	private String languageCode;

	@ScriptVariable
	private Page currentPage;

	@Inject
	@Source("sling-object")
	ResourceResolver resourceResolver;

	@PostConstruct
	public void init() {

		getAltLanguageList();
	}

	public  List<Map<String, String>> getAlternateLanguageLinks() {
		List<Map<String, String>> dataList = new ArrayList<>();
		logger.debug("Inside HrefLangModel getHrefLangData() method invoked : {0}");
		try {
			if (Objects.nonNull(resourceResolver) && Objects.nonNull(currentPage)) {
				String currentPageName = currentPage.getName();
				String currentPagePath = currentPage.getPath();
				logger.debug("Current Page Name : {}", currentPageName);
				logger.debug("Current Page Path : {}", currentPagePath);
				InheritanceValueMap ivm = new HierarchyNodeInheritanceValueMap(currentPage.getContentResource());
				Session session = resourceResolver.adaptTo(Session.class);
				QueryManager queryManager = session.getWorkspace().getQueryManager();
				String hrefLangQuery="";
				String rootPath="";
				if(Objects.nonNull(ivm.getInherited("rootpath",String.class))){
					 rootPath=ivm.getInherited("rootpath",String.class);
				}else {
					rootPath="/content/ifliwebsite/in";
				}
				if (currentPage.getParent().getPath().toString().equals("/content/ifliwebsite/in")) {
					hrefLangQuery = "SELECT * FROM [cq:PageContent] AS s WHERE ISDESCENDANTNODE(s,'/content/ifliwebsite/in') AND s.[cq:template]='/conf/ifliwebsite/settings/wcm/templates/home-page'";
				}else {
					hrefLangQuery = "SELECT * FROM [cq:Page] AS s WHERE ISDESCENDANTNODE(s," + "'" +rootPath + "'" + ") and NAME() = " + "'" + currentPageName + "'";
				}

				logger.debug("Query for HrefLang : {}", hrefLangQuery);
				Query query = queryManager.createQuery(hrefLangQuery, Query.JCR_SQL2);
				QueryResult queryResult = query.execute();
				NodeIterator nodeIterator = queryResult.getNodes();
					while (nodeIterator.hasNext()) {
						Map<String, String> hrefLangDataMap = new LinkedHashMap<>();

						Node node = nodeIterator.nextNode();
						String pagepath="";
						if(node.getPath().contains(JcrConstants.JCR_CONTENT)){
							pagepath=node.getPath().toString().replace(JcrConstants.JCR_CONTENT,"");
						}else {
							pagepath=node.getPath();
						}
						Page page = resourceResolver.getResource(pagepath).adaptTo(Page.class);

						hrefLangDataMap.put("contentPath",pagepath);
						InheritanceValueMap ivmlang=new HierarchyNodeInheritanceValueMap(page.getContentResource());
						if(Objects.nonNull(ivmlang.getInherited("langcode",String.class))){
							hrefLangDataMap.put("langCode",ivmlang.getInherited("langcode",String.class));
						}
						dataList.add(hrefLangDataMap);
					}
				}
		} catch (InvalidQueryException ex) {
			logger.error("InvalidQueryException"+ex);
		} catch (RepositoryException ex) {
			logger.error("RepositoryException"+ex);
		}catch (Exception e){
			logger.error("Exception"+e);
		}
		logger.debug("List of HrefLang Data : {}", dataList);
		return dataList;
	}

	public List<Map<String, String>> getAltLanguageList(){
		List<Map<String, String>> altLangList = new ArrayList<>();

		try{
			if (Objects.nonNull(resourceResolver) && Objects.nonNull(currentPage)) {
				String currentPageName = currentPage.getName();
				String currentPagePath = currentPage.getPath();
				logger.debug("Current Page Name : {}", currentPageName);
				logger.debug("Current Page Path : {}", currentPagePath);
				InheritanceValueMap ivm = new HierarchyNodeInheritanceValueMap(currentPage.getContentResource());
				Session session = resourceResolver.adaptTo(Session.class);
				QueryManager queryManager = session.getWorkspace().getQueryManager();
				String rootPath="/content/ifliwebsite/in";
				String hrefLangQuery="";

				if (currentPage.getParent().getPath().toString().equals("/content/ifliwebsite/in")) {
					hrefLangQuery = "SELECT * FROM [cq:PageContent] AS s WHERE ISDESCENDANTNODE(s,'/content/ifliwebsite/in') AND s.[cq:template]='/conf/ifliwebsite/settings/wcm/templates/home-page'";
				}else {
					hrefLangQuery="SELECT * FROM [cq:Page] AS s WHERE ISDESCENDANTNODE(s," + "'" +rootPath + "'" + ") and NAME() = " + "'" + currentPageName + "'";
				}


				logger.debug("Query for HrefLang : {}", hrefLangQuery);
				Query query = queryManager.createQuery(hrefLangQuery, Query.JCR_SQL2);
				QueryResult queryResult = query.execute();
				NodeIterator nodeIterator = queryResult.getNodes();
				while (nodeIterator.hasNext()) {
					Map<String, String> hrefLangDataMap = new LinkedHashMap<>();

					Node node = nodeIterator.nextNode();
					String pagepath="";
					if(node.getPath().contains(JcrConstants.JCR_CONTENT)){
						pagepath=node.getPath().toString().replace(JcrConstants.JCR_CONTENT,"");
					}else {
						pagepath=node.getPath();
					}
					Page page = resourceResolver.getResource(pagepath).adaptTo(Page.class);

					hrefLangDataMap.put("contentPath",pagepath);
					InheritanceValueMap ivmlang=new HierarchyNodeInheritanceValueMap(page.getContentResource());
					/* Added Condition to not to show hreflang for other languages*/
					if(pagepath.contains("/te/knowledge-center") || pagepath.contains("/mr/knowledge-center") || pagepath.contains("/hi/knowledge-center") || pagepath.contains("/gu/knowledge-center") || pagepath.contains("/ta/knowledge-center")){
						String[] pageNodes = pagepath.split("/");
						if(pageNodes.length <= 7){
							if(getLangCode(pagepath) != "unknown") {
								if (Objects.nonNull(ivmlang.getInherited("langcode", String.class))) {
									hrefLangDataMap.put("langCode", getLangCode(pagepath));
								}
								altLangList.add(hrefLangDataMap);
							}
						}
					}else {
						if(getLangCode(pagepath) != "unknown") {
							if (Objects.nonNull(ivmlang.getInherited("langcode", String.class))) {
//						hrefLangDataMap.put("langCode",ivmlang.getInherited("langcode",String.class));
								hrefLangDataMap.put("langCode", getLangCode(pagepath));
							}
//						if(hideHrefLang(currentPage.getPath(),pagepath)){
							altLangList.add(hrefLangDataMap);
//						}
						}
					}
				}
			}

		} catch (Exception e) {
			throw new RuntimeException(e);
		}

		return altLangList;
	}


	public String getLangCode (String pagePath){
		String langCode="";
		if(pagePath.startsWith("/content/ifliwebsite/in/en")){
			langCode="en-in";
		}else if(pagePath.startsWith("/content/ifliwebsite/in/hi")){
			langCode="hi-in";
		}else if(pagePath.startsWith("/content/ifliwebsite/in/gu")){
			langCode="gu-in";
		}else if(pagePath.startsWith("/content/ifliwebsite/in/te")){
			langCode="te-in";
		}else if(pagePath.startsWith("/content/ifliwebsite/in/mr")){
			langCode="mr-in";
		}
		// else if(pagePath.startsWith("/content/ifliwebsite/in/ta")){
		// 	langCode="ta-in";
		// }else if(pagePath.startsWith("/content/ifliwebsite/in/bn")){
		// 	langCode="bn-in";
		// }
		else {
			langCode="unknown";
		}
		return langCode;
	}
	public Boolean hideHrefLang(String currentPage,String pagePath){
		Boolean hideHrefLang = false;
		if(pagePath.startsWith(currentPage)){
			hideHrefLang = false;
		}else{
			hideHrefLang = true;
		}
		return hideHrefLang;
	}


}
