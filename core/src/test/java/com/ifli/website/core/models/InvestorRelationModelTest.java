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
public class InvestorRelationModelTest {
    private final AemContext aemContext = new AemContext();

    InvestorRelationModel investorRelationModel;

    @BeforeEach
    void setUp() {
        aemContext.addModelsForClasses(InvestorRelationModel.class);
        aemContext.load().json("/com/ifli/website/core/models/InvestorRelationModel.json", "/content/ifliwebsite/in/en");
        Resource resource = aemContext.currentResource("/content/ifliwebsite/in/en/investorrelationdata");
        investorRelationModel = resource.adaptTo(InvestorRelationModel.class);
    }

    @Test
    void getFolderpathTest() {
        String actual = investorRelationModel.getFolderpath();
        Assert.assertEquals("/content/dam/ifliwebsite/in/en/investor-relations", actual);
    }

    @Test
    void getCardOptionsTest() {
        Map<String, Object> newMap = investorRelationModel.getCardOptions();
        Assert.assertTrue(newMap.containsKey("cardOptionsList"));
        ArrayList<Map> newArrayList = (ArrayList) newMap.get("cardOptionsList");
        String[] key = new String[]{"currentfolder_name", "key"};
        String[] cardheading = new String[]{"Select Period", "cardheading"};
        String[] cardsubheading = new String[]{"Select Period", "cardsubheading"};
        String[] drop = new String[]{"on", "off"};

        for (int i = 0; i < newArrayList.size(); ++i) {
            Map<String, String> objectMap = (Map) newArrayList.get(i);
            Assert.assertEquals(key[i], (String) objectMap.get("key"));
            Assert.assertEquals(cardheading[i], (String) objectMap.get("cardheading"));
            Assert.assertEquals(cardsubheading[i], (String) objectMap.get("cardsubheading"));
            Assert.assertEquals(drop[i], (String) objectMap.get("drop"));
        }
    }

    @Test
    void getCardSectionsTest() {
        Map<String, Object> newMap = investorRelationModel.getCardSections();
        Assert.assertTrue(newMap.containsKey("cardSectionList"));
        ArrayList<Map> newArrayList = (ArrayList) newMap.get("cardSectionList");
        String[] heading = new String[]{"heading 1", "heading 2"};
        String[] contactdescriptionlink = new String[]{"contactdescriptionlink 1", "contactdescriptionlink 2"};
        String[] page = new String[]{"page 1", "page 2"};

        for (int i = 0; i < newArrayList.size(); ++i) {
            Map<String, String> objectMap = (Map) newArrayList.get(i);
            Assert.assertEquals(heading[i], (String) objectMap.get("heading"));
            Assert.assertEquals(contactdescriptionlink[i], (String) objectMap.get("contactdescriptionlink"));
            Assert.assertEquals(page[i], (String) objectMap.get("page"));
        }
    }
}
