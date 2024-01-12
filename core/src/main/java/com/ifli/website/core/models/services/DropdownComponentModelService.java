package com.ifli.website.core.models.services;

import java.util.Map;

public interface DropdownComponentModelService {
    String getLabel();
    String getSelected();
    Map<String, Object> getDropdownOptions();
}
