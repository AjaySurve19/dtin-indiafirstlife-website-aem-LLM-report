package com.ifli.website.core.models.services;

import java.util.List;
import java.util.Map;

public interface KnowledgeCenterModelService {
    String getText();


    Map<String, Object> getKCOptions();
    List<String> cqTags();

}
