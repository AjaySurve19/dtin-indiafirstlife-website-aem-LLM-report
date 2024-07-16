package com.ifli.website.core.services.impl;

import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.ContentFragmentException;
import com.adobe.cq.dam.cfm.FragmentTemplate;
import com.ifli.website.core.services.CsvService;
import com.ifli.website.core.services.ResourceHelper;
import com.opencsv.CSVReader;
import org.apache.jackrabbit.JcrConstants;
import org.apache.jackrabbit.commons.JcrUtils;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.jcr.resource.api.JcrResourceConstants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.Node;
import javax.jcr.PathNotFoundException;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.UnsupportedEncodingException;
import java.util.*;


@Component(service = CsvService.class,immediate = true)
public class CsvServiceImpl implements CsvService {
	@Reference
	ResourceHelper resourceHelper;
	private static final String SLING_FOLDER = JcrResourceConstants.NT_SLING_FOLDER;
	private Logger logger = LoggerFactory.getLogger(this.getClass());

	String CF_MODEL;
	String DATA="data";
	String MASTER="master";
	@Override
	public boolean contentFragmentCreation(Map<String, Object> separationConfigMap) {
		ResourceResolver resourceResolver = null;
		Session session;

		String cf_model=separationConfigMap.get("cf_model").toString();
		String folderpath=separationConfigMap.get("cf_folderpath").toString();
		String FRAGMENT_NAME=separationConfigMap.get("fragment-name").toString();
		if (Objects.nonNull(separationConfigMap)){
			try {
				resourceResolver = resourceHelper.getResourceResolver();
				session = resourceResolver.adaptTo(Session.class);
				InputStream csvStream = (InputStream) separationConfigMap.get("csvInputStream");
				String csvName = (String) separationConfigMap.get("csvName");
				char separator = (char) separationConfigMap.get("separator");
				char quote = (char) separationConfigMap.get("quote");
				char escape = (char) separationConfigMap.get("escape");
				int line = (int) separationConfigMap.get("line");
				boolean strictQuotes = (boolean) separationConfigMap.get("strictQuotes");
				boolean ignoreLeadingWhiteSpace = (boolean) separationConfigMap.get("ignoreLeadingWhiteSpace");
				boolean keepCR = (boolean) separationConfigMap.get("keepCR");
				Node csvRootPathNode = null;
				csvRootPathNode = JcrUtils.getOrCreateByPath(folderpath, SLING_FOLDER, session);

				CSVReader csvReader = new CSVReader(new InputStreamReader(csvStream,"UTF-8"), separator, quote, escape, line, strictQuotes, ignoreLeadingWhiteSpace,keepCR);

				List<String[]> csvAllRowList=csvReader.readAll();
				Iterator<String[]> rowListIterator = csvAllRowList.iterator();
				List<String> columnList = new ArrayList<>();
				if (rowListIterator.hasNext()) {
					String[] row = rowListIterator.next();
					for (String column : row) {
						String columnName = column.trim().toLowerCase().replaceAll("\\s+", "");
						columnList.add(columnName);
					}
				}
				int rowNo=1;
				while (rowListIterator.hasNext()){
					String[] row=rowListIterator.next();
					Resource templateResc= resourceResolver.resolve(cf_model);
					Resource cfParentResc=resourceResolver.resolve(csvRootPathNode.getPath());
					FragmentTemplate fragmentTemplate=templateResc.adaptTo(FragmentTemplate.class);
					Node node=resourceResolver.getResource(cfParentResc.getPath()).adaptTo(Node.class);
					if (node.hasNode(FRAGMENT_NAME+rowNo)){
						Node modelNode=node.getNode(FRAGMENT_NAME+"-"+rowNo);
						modelNode.remove();
						session.save();
					}
					ContentFragment contentFragment = fragmentTemplate.createFragment(cfParentResc, FRAGMENT_NAME +"-"+rowNo, String.valueOf(FRAGMENT_NAME+" "+rowNo));
					resourceResolver.commit();
					Resource cfResource = contentFragment.adaptTo(Resource.class);
					Node cfNode = cfResource.adaptTo(Node.class);
					if(cfNode.hasNode(JcrConstants.JCR_CONTENT)){
						Node jcrNode = cfNode.getNode(JcrConstants.JCR_CONTENT);
						if(jcrNode.hasNode(DATA)){
							Node data =jcrNode.getNode(DATA) ;
							if(data.hasNode(MASTER)){
							Node master = data.getNode(MASTER) ;
							if(Objects.nonNull(master)){
								for (int i=0;i<row.length;i++){
									String columnName=columnList.get(i).toLowerCase();
									String columnValue=row[i].trim().isEmpty() ? "" : row[i].trim();
									master.setProperty(columnName,columnValue);
								}
							}
							session.save();
							rowNo++;
							resourceResolver.commit();}
						}
					}
				}
				csvReader.close();
				return true;
			} catch (LoginException e) {
				logger.error("LoginException"+e.getMessage());
			} catch (RepositoryException e) {
				logger.error("RepositoryException"+e.getMessage());
			} catch (UnsupportedEncodingException e) {
				logger.error("UnsupportedEncodingException"+e.getMessage());
			} catch (IOException e) {
				logger.error("IOException"+e.getMessage());
			} catch (ContentFragmentException e) {
				logger.error("ContentFragmentException"+e.getMessage());
			} finally {
				if(resourceResolver != null && resourceResolver.isLive()) {
					resourceResolver.close();
				}
			}
		}
		return false;
	}

	@Override
	public boolean processCSV(Map<String, Object> separationConfigMap) {
		ResourceResolver resourceResolver=null;
		Session session=null;
		if (Objects.nonNull(separationConfigMap)){
			try {
				resourceResolver=resourceHelper.getResourceResolver();
				session=resourceResolver.adaptTo(Session.class);
				String cf_model=separationConfigMap.get("cf_model").toString();
				String folderpath=separationConfigMap.get("cf_folderpath").toString();
				InputStream csvStream = (InputStream) separationConfigMap.get("csvInputStream");
				char separator = (char) separationConfigMap.get("separator");
				char quote = (char) separationConfigMap.get("quote");
				char escape = (char) separationConfigMap.get("escape");
				int line = (int) separationConfigMap.get("line");
				boolean strictQuotes = (boolean) separationConfigMap.get("strictQuotes");
				boolean ignoreLeadingWhiteSpace = (boolean) separationConfigMap.get("ignoreLeadingWhiteSpace");
				boolean keepCR = (boolean) separationConfigMap.get("keepCR");
				Node csvRootPathNode = null;
				csvRootPathNode = JcrUtils.getOrCreateByPath(folderpath, SLING_FOLDER, session);

				CSVReader csvReader = new CSVReader(new InputStreamReader(csvStream,"UTF-8"), separator, quote, escape, line, strictQuotes, ignoreLeadingWhiteSpace,keepCR);
				String[] header=csvReader.readNext();
				List<String> columnList = new ArrayList<>();
				for (String column : header) {
					String columnName = column.trim().toLowerCase().replaceAll("\\s+", "");
					columnList.add(columnName);
				}
				if (Objects.nonNull(header)){
					List<String> headerList = Arrays.asList(header);
					int fundName=headerList.indexOf("FundName");
					int productName=headerList.indexOf("ProductName");
					String[] record;
					int rowNo=1;
					while ((record=csvReader.readNext())!=null){
						String folderName=record[fundName];
						String fragmentName=record[productName].toLowerCase().replaceAll(" ","-");
						String[] row=record;
						Resource templateResc= resourceResolver.resolve(cf_model);
						Resource cfParentResc=resourceResolver.resolve(csvRootPathNode.getPath());
						FragmentTemplate fragmentTemplate=templateResc.adaptTo(FragmentTemplate.class);
						Node node=resourceResolver.getResource(cfParentResc.getPath()).adaptTo(Node.class);
						Node fundNode=JcrUtils.getOrCreateByPath(node.getPath()+"/"+folderName, JcrResourceConstants.NT_SLING_ORDERED_FOLDER,session);
						session.save();
						if (fundNode!=null && fundNode.hasNode(fragmentName+rowNo)){
							Node modelNode=node.getNode(fragmentName+"-"+rowNo);
							modelNode.remove();
							session.save();
						}
						cfParentResc=resourceResolver.resolve(fundNode.getPath());
						ContentFragment contentFragment = fragmentTemplate.createFragment(cfParentResc, fragmentName +"-"+rowNo, fragmentName+" "+rowNo);
						resourceResolver.commit();
						Resource cfResource = contentFragment.adaptTo(Resource.class);
						Node cfNode = cfResource.adaptTo(Node.class);
						if(cfNode.hasNode(JcrConstants.JCR_CONTENT)){
							Node jcrNode = cfNode.getNode(JcrConstants.JCR_CONTENT);
							if(jcrNode.hasNode(DATA)){
								Node data =  jcrNode.getNode(DATA);
								if(data.hasNode(MASTER)){
									Node master =data.getNode(MASTER);
									for (int i=0;i<row.length;i++){
										String columnName=columnList.get(i).toLowerCase();
										String columnValue=row[i].trim().isEmpty() ? "" : row[i].trim();
										master.setProperty(columnName,columnValue);
									}
								}
							}
						}
						session.save();
						rowNo++;
						resourceResolver.commit();
					}
					return true;
				}
			} catch (LoginException | RepositoryException | IOException | ContentFragmentException e) {
				logger.error("Exception in the ProcessCSV() {}",e);
			}finally {
				if (Objects.nonNull(resourceResolver)){
					if (resourceResolver.isLive()){
						resourceResolver.close();
					}
				}
				if (Objects.nonNull(session)){
					if (session.isLive()){
						session.logout();
					}
				}
			}
		}
		return false;
	}

	@Override
	public boolean assetsCSV(Map<String, Object> separationConfigMap) {
		ResourceResolver resourceResolver=null;
		Session session=null;
		if (Objects.nonNull(separationConfigMap)){
			try {
				logger.debug("Inside Asset CSV");
				resourceResolver=resourceHelper.getResourceResolver();
				session=resourceResolver.adaptTo(Session.class);

				InputStream csvStream = (InputStream) separationConfigMap.get("csvInputStream");
				char separator = (char) separationConfigMap.get("separator");
				char quote = (char) separationConfigMap.get("quote");
				char escape = (char) separationConfigMap.get("escape");
				int line = (int) separationConfigMap.get("line");
				boolean strictQuotes = (boolean) separationConfigMap.get("strictQuotes");
				boolean ignoreLeadingWhiteSpace = (boolean) separationConfigMap.get("ignoreLeadingWhiteSpace");
				boolean keepCR = (boolean) separationConfigMap.get("keepCR");

				CSVReader csvReader = new CSVReader(new InputStreamReader(csvStream,"UTF-8"), separator, quote, escape, line, strictQuotes, ignoreLeadingWhiteSpace,keepCR);
				String[] header=csvReader.readNext();
				List<String> columnList = new ArrayList<>();
				for (String column : header) {
					String columnName = column.trim().toLowerCase().replaceAll("\\s+", "");
					columnList.add(columnName);
				}
				logger.debug("Inside header CSV");
				if (Objects.nonNull(header)){
					List<String> headerList = Arrays.asList(header);
					int assetPath=headerList.indexOf("Image URL");
					int altText=headerList.indexOf("Alt Text");
					int imageTitle=headerList.indexOf("Image Title");
					String[] record;
					int rowNo=1;
					while ((record=csvReader.readNext())!=null){
						if(Objects.nonNull(resourceResolver.getResource(record[assetPath]))){
							Node n=resourceResolver.getResource(record[assetPath]).adaptTo(Node.class);
							logger.debug("Inside PATH CSV"+record[assetPath]);
							n.getNode(JcrConstants.JCR_CONTENT).getNode("metadata").setProperty("dc:title",record[altText]);
							session.save();
							n.getNode(JcrConstants.JCR_CONTENT).getNode("metadata").setProperty("dc:description",record[imageTitle]);

						}
						rowNo++;
						resourceResolver.commit();
					}
					return true;
				}
			} catch (LoginException| IOException e) {
				logger.error("Exception in the ProcessCSV() {}",e.getMessage());
			} catch (PathNotFoundException e) {
				logger.error("PathNotFoundException in the ProcessCSV() {}",e.getMessage());
			} catch (RepositoryException e) {
				logger.error("RepositoryException in the ProcessCSV() {}",e.getMessage());
			} finally {
				if (Objects.nonNull(resourceResolver)){
					if (resourceResolver.isLive()){
						resourceResolver.close();
					}
				}
				if (Objects.nonNull(session)){
					if (session.isLive()){
						session.logout();
					}
				}
			}
		}
		return false;
	}

	@Override
	public boolean metaCSV(Map<String, Object> separationConfigMap) {
		ResourceResolver resourceResolver=null;
		Session session=null;
		if (Objects.nonNull(separationConfigMap)){
			try {
				logger.debug("Inside Asset CSV");
				resourceResolver=resourceHelper.getResourceResolver();
				session=resourceResolver.adaptTo(Session.class);

				InputStream csvStream = (InputStream) separationConfigMap.get("csvInputStream");
				char separator = (char) separationConfigMap.get("separator");
				char quote = (char) separationConfigMap.get("quote");
				char escape = (char) separationConfigMap.get("escape");
				int line = (int) separationConfigMap.get("line");
				boolean strictQuotes = (boolean) separationConfigMap.get("strictQuotes");
				boolean ignoreLeadingWhiteSpace = (boolean) separationConfigMap.get("ignoreLeadingWhiteSpace");
				boolean keepCR = (boolean) separationConfigMap.get("keepCR");

				CSVReader csvReader = new CSVReader(new InputStreamReader(csvStream,"UTF-8"), separator, quote, escape, line, strictQuotes, ignoreLeadingWhiteSpace,keepCR);
				String[] header=csvReader.readNext();
				List<String> columnList = new ArrayList<>();
				for (String column : header) {
					String columnName = column.trim().toLowerCase().replaceAll("\\s+", "");
					columnList.add(columnName);
				}
				logger.debug("Inside header CSV");
				if (Objects.nonNull(header)){
					List<String> headerList = Arrays.asList(header);
					String[] record;
					int rowNo=1;
					while ((record=csvReader.readNext())!=null){
						if(Objects.nonNull(resourceResolver.getResource(record[headerList.indexOf("Page URL")]))){
							Node n=resourceResolver.getResource(record[headerList.indexOf("Page URL")]).adaptTo(Node.class);
							logger.debug("Inside PATH CSV"+record[headerList.indexOf("Page URL")]);
							if(record[headerList.indexOf("Title")]!=""){
								n.getNode(JcrConstants.JCR_CONTENT).setProperty("pageTitle",record[headerList.indexOf("Title")]);
								session.save();
							}
							if(record[headerList.indexOf("Title")]!=""){
								n.getNode(JcrConstants.JCR_CONTENT).setProperty("jcr:title",record[headerList.indexOf("Title")]);
								session.save();
							}
							if(record[headerList.indexOf("Description")]!=""){
								n.getNode(JcrConstants.JCR_CONTENT).setProperty("jcr:description",record[headerList.indexOf("Description")]);
								session.save();
							}
							if(record[headerList.indexOf("og:type")]!=""){
								n.getNode(JcrConstants.JCR_CONTENT).setProperty("ogtype",record[headerList.indexOf("og:type")]);
								session.save();
							}
							if(record[headerList.indexOf("og:image")]!=""){
								n.getNode(JcrConstants.JCR_CONTENT).setProperty("ogimageurl",record[headerList.indexOf("og:image")]);
								session.save();
							}

							if(!n.getNode(JcrConstants.JCR_CONTENT).hasNode("metaTags")){
								n.getNode(JcrConstants.JCR_CONTENT).addNode("metaTags", JcrConstants.NT_UNSTRUCTURED);
								session.save();
							}
							for (int i = 0; i < headerList.size(); i++) {
								if(headerList.get(i).contains("twitter")){
									if(!n.getNode(JcrConstants.JCR_CONTENT).getNode("metaTags").hasNode("item"+i)){
										n.getNode(JcrConstants.JCR_CONTENT).getNode("metaTags").addNode("item"+i, JcrConstants.NT_UNSTRUCTURED);
										session.save();
										n.getNode(JcrConstants.JCR_CONTENT).getNode("metaTags").getNode("item"+i).setProperty("metaContent",record[headerList.indexOf(headerList.get(i))]);
										session.save();
										n.getNode(JcrConstants.JCR_CONTENT).getNode("metaTags").getNode("item"+i).setProperty("metaName",headerList.get(i));
										session.save();
									}
								}
							}

						}
						rowNo++;
						resourceResolver.commit();
					}
					return true;
				}
			} catch (LoginException| IOException e) {
				logger.error("Exception in the ProcessCSV() {}",e.getMessage());
			} catch (PathNotFoundException e) {
				logger.error("PathNotFoundException in the ProcessCSV() {}",e.getMessage());
			} catch (RepositoryException e) {
				logger.error("RepositoryException in the ProcessCSV() {}",e.getMessage());
			} finally {
				if (Objects.nonNull(resourceResolver)){
					if (resourceResolver.isLive()){
						resourceResolver.close();
					}
				}
				if (Objects.nonNull(session)){
					if (session.isLive()){
						session.logout();
					}
				}
			}
		}
		return false;
	}
}
