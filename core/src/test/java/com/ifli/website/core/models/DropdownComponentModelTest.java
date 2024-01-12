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
public class DropdownComponentModelTest {
    private final AemContext aemContext=new AemContext();

    DropdownComponentModel dropdownComponentModel;

    @BeforeEach
    void setUp(){
        aemContext.addModelsForClasses(DropdownComponentModel.class);
        aemContext.load().json("/com/ifli/website/core/models/DropdownComponentModel.json","/content/ifliwebsite/in/en");
        Resource resource= aemContext.currentResource("/content/ifliwebsite/in/en/downloadcomponentdata");
        dropdownComponentModel=resource.adaptTo(DropdownComponentModel.class);
    }

    @Test
    void getLabelTest() {
        String actual = dropdownComponentModel.getLabel();
        Assert.assertEquals("Select Year", actual);
    }

    @Test
    void getSelectedTest() {
        String actual = dropdownComponentModel.getSelected();
        Assert.assertEquals("2023", actual);
    }

    @Test
    void getDropdownOptionsTest() {
        Map<String, Object> newMap = dropdownComponentModel.getDropdownOptions();
        Assert.assertTrue(newMap.containsKey("dropdownOptionsList"));
        ArrayList<Map> newArrayList = (ArrayList) newMap.get("dropdownOptionsList");
        String[] tab = new String[]{"2023", "2022"};

        for (int i = 0; i < newArrayList.size(); ++i) {
            Map<String, String> objectMap = (Map) newArrayList.get(i);
            Assert.assertEquals(tab[i], (String) objectMap.get("tab"));
        }
    }
}
