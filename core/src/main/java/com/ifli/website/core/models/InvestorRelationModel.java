package com.ifli.website.core.models;

import com.ifli.website.core.constants.IFLIComponentConstants;
import com.ifli.website.core.models.services.InvestorRelationModelService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.Default;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.ChildResource;
import org.apache.sling.models.annotations.injectorspecific.InjectionStrategy;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import javax.annotation.PostConstruct;
import java.util.*;

@Model(adaptables = {SlingHttpServletRequest.class, Resource.class},
        adapters = InvestorRelationModelService.class,
        defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL,
        resourceType = InvestorRelationModel.COMPONENT_PATH)
public class InvestorRelationModel implements InvestorRelationModelService {

    protected static final String COMPONENT_PATH= IFLIComponentConstants.INVESTORRELATION_COMPONENT;

    @ValueMapValue
    private String folderpath;

    /* Multifield cards Start */
    @ChildResource(name = "cardMul",injectionStrategy = InjectionStrategy.OPTIONAL) @Default
    private List<Resource> cardList;

    Map<String,Object> cardOptions= new HashMap<>();

    public InvestorRelationModel populateCardList(){
        if (Objects.nonNull(cardList)){
            cardOptions.put("cardOptionsList",getCardOptionMap(cardList));
        }
        return this;
    }

    private List<Object> getCardOptionMap(List<Resource> resources){
        List<Object> cardOptionsList= new ArrayList<>();
        if (Objects.nonNull(resources)){
            resources.forEach(cardListMap ->{
                Map<String, Object> cardMap= new HashMap<>();
                if (Objects.nonNull(cardListMap)){
                    cardListMap.getValueMap().forEach(cardMap::put);
                }
                cardOptionsList.add(cardMap);
            });
        }
        return cardOptionsList;
    }
    /* Multifield cards End */

    /* Multifield Card Section Start */
    @ChildResource(name = "cardMulsection",injectionStrategy = InjectionStrategy.OPTIONAL) @Default
    private List<Resource> cardSectionList;

    Map<String,Object> cardSections= new HashMap<>();

    public InvestorRelationModel populateCardSectionList(){
        if (Objects.nonNull(cardSectionList)){
            cardSections.put("cardSectionList",getCardSectionMap(cardSectionList));
        }
        return this;
    }

    private List<Object> getCardSectionMap(List<Resource> resources){
        List<Object> cardSectionList= new ArrayList<>();
        if (Objects.nonNull(resources)){
            resources.forEach(cardSectionListMap ->{
                Map<String, Object> cardSectionMap= new HashMap<>();
                if (Objects.nonNull(cardSectionListMap)){
                    cardSectionListMap.getValueMap().forEach(cardSectionMap::put);
                }
                cardSectionList.add(cardSectionMap);
            });
        }
        return cardSectionList;
    }

    /* Multifield Card Section End */

    @PostConstruct
    public void init(){
        populateCardList();
        populateCardSectionList();
    }

    public String getFolderpath() {
        return folderpath;
    }

    public Map<String, Object> getCardOptions() {
        return cardOptions;
    }

    public Map<String, Object> getCardSections() {
        return cardSections;
    }
}
