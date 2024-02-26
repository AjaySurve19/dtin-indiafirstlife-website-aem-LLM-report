package com.ifli.website.core.services.impl;


import com.adobe.cq.dam.cfm.ContentElement;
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
	private static final String SLING_FOLDER = "sling:Folder";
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
					Node jcrNode = cfNode.hasNode(JcrConstants.JCR_CONTENT) ? cfNode.getNode(JcrConstants.JCR_CONTENT) : null;
					Node data = jcrNode.hasNode(DATA) ? jcrNode.getNode(DATA) : null;
					Node master = data.hasNode(MASTER) ? data.getNode(MASTER) : null;
					for (int i=0;i<row.length;i++){
						String columnName=columnList.get(i).toLowerCase();
						String columnValue=row[i].trim().isEmpty() ? "" : row[i].trim();
						master.setProperty(columnName,columnValue);
					}
					session.save();
					rowNo++;
					resourceResolver.commit();
				}
				csvReader.close();
				return true;
			} catch (LoginException e) {
				throw new RuntimeException(e);
			} catch (RepositoryException e) {
				throw new RuntimeException(e);
			} catch (UnsupportedEncodingException e) {
				throw new RuntimeException(e);
			} catch (IOException e) {
				throw new RuntimeException(e);
			} catch (ContentFragmentException e) {
				throw new RuntimeException(e);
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
						Node jcrNode = cfNode.hasNode(JcrConstants.JCR_CONTENT) ? cfNode.getNode(JcrConstants.JCR_CONTENT) : null;
						Node data = jcrNode.hasNode(DATA) ? jcrNode.getNode(DATA) : null;
						Node master = data.hasNode(MASTER) ? data.getNode(MASTER) : null;
						for (int i=0;i<row.length;i++){
							String columnName=columnList.get(i).toLowerCase();
							String columnValue=row[i].trim().isEmpty() ? "" : row[i].trim();
							master.setProperty(columnName,columnValue);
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
}
