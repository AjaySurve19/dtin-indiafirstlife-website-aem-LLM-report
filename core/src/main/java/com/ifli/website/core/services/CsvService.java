package com.ifli.website.core.services;

import java.util.Map;

public interface CsvService {
	public boolean contentFragmentCreation(Map<String, Object> separationConfigMap);
	public boolean processCSV(Map<String, Object> separationConfigMap);

	public boolean assetsCSV(Map<String, Object> separationConfigMap);

	public boolean metaCSV(Map<String, Object> separationConfigMap);
}
