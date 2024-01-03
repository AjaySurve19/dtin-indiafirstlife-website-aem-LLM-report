package com.ifli.website.core.models;

import io.wcm.testing.mock.aem.junit5.AemContext;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import junitx.framework.Assert;
import org.apache.sling.api.resource.Resource;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import java.util.ArrayList;
import java.util.Map;

@ExtendWith(AemContextExtension.class)
public class ClaimFormModelTest {

    private final AemContext aemContext=new AemContext();

    ClaimFormModel claimFormModel;

    @BeforeEach
    void setUp(){
        aemContext.addModelsForClasses(ClaimFormModel.class);
        aemContext.load().json("/com/ifli/website/core/models/ClaimFormModel.json","/content/ifliwebsite/in/en");
        Resource resource= aemContext.currentResource("/content/ifliwebsite/in/en/downloadclaimform");
        claimFormModel=resource.adaptTo(ClaimFormModel.class);
    }

    @Test
    void getPdfFolderPathTest() {
        String actual = claimFormModel.getPdfFolderPath();
        Assert.assertEquals("/content/dam/ifliwebsite/in/en/download-center/applications", actual);
    }

    @Test
    void getDropdownOptionsTest() {
        Map<String, Object> newMap = claimFormModel.getDropdownOptions();
        junit.framework.Assert.assertTrue(newMap.containsKey("dropdownOptionsList"));
        ArrayList<Map> newArrayList = (ArrayList) newMap.get("dropdownOptionsList");
        String[] option = new String[]{"Individual", "Group"};

        for (int i = 0; i < newArrayList.size(); ++i) {
            Map<String, String> objectMap = (Map) newArrayList.get(i);
            Assert.assertEquals(option[i], (String) objectMap.get("option"));
        }
    }

}