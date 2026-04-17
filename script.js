// the item to which we have to drag so it should make draggable and inside it you have to set dragstart eventlistner.
// the element on which you are putting or droping so that element should be make as dropable.
// so in our case we are making tier list as dropable and image as draggable.
// Every item (card/image/text) → must be draggable
// Every tier (row/box) → must be a drop zone
// dragstart → when dragging begins
// dragover → REQUIRED on drop zone (otherwise drop won’t work)
// drop → where item is released.
const submitBtn = document.getElementById("submit-btn");
const placeholderEnteredData = document.getElementById("tier-input-placeholder");
const sectionForNewTier = document.getElementById("tier-bucket");

const submitBtnUrl = document.getElementById("submit-btn-url");
const submitUrlInput = document.getElementById("tier-url-input");
const nonTierImgSection = document.getElementById("non-tier-sec");
let currentDraggedItem;
const nonTierSecDivContainer=document.getElementsByClassName("non-tier-image-div");
console.log(nonTierSecDivContainer);

// It will give all the element in form of HTMLCollection

for (const itemsUrl of nonTierSecDivContainer) {
    setUpItemContainerForDrag(itemsUrl);
}
submitBtn.addEventListener('click', (event) => {
        event.preventDefault();
        if (placeholderEnteredData.value === "") {
            alert(`Enter valid tier name`);
            return;
        }
        createNewTier(placeholderEnteredData.value);
        placeholderEnteredData.value = "";
});

function createNewTier(userInput) {
        const TierHeading = document.createElement('h1');
        TierHeading.classList.add('NewTier-heading');
        TierHeading.textContent = userInput;

        const Tierdiv = document.createElement('div');
        Tierdiv.classList.add('NewTierDiv');
        
        const OuterDiv = document.createElement('div');
        OuterDiv.classList.add('NewOuterDiv');

        OuterDiv.appendChild(TierHeading);
        OuterDiv.appendChild(Tierdiv);
        sectionForNewTier.appendChild(OuterDiv);
        placeholderEnteredData.value="";
        setUpDropZone(OuterDiv);
        
}

submitBtnUrl.addEventListener('click', (event) => {
        event.preventDefault();
        if (submitUrlInput.value === "") {
            alert(`Enter valid image URL`);
            return;
        }
        createNewTierImage(submitUrlInput.value);
        submitUrlInput.value = "";
});

function createNewTierImage(inputUrlImg) {
        const divInsideSection = document.createElement('div');
        divInsideSection.classList.add("non-tier-image-div");
        divInsideSection.setAttribute('draggable', 'true')
        //   This will make the div draggable you will see if we make draggable false then also you will see in web page that is default behaviour of browser

        const InsideImg = document.createElement('img');
        InsideImg.classList.add("non-tier-img");
        InsideImg.src = inputUrlImg;

        divInsideSection.appendChild(InsideImg);
        nonTierImgSection.appendChild(divInsideSection);
        submitUrlInput.value="";
        setUpItemContainerForDrag(divInsideSection);
}
function setUpItemContainerForDrag(passCollection)
{
    passCollection.addEventListener('dragstart',(event)=>{
        console.log(event.target.parentNode);
        currentDraggedItem=event.target.parentNode;
        // here due to some event delegation and propogation control reach to child which is img but we want to div so therefore we access parentNode.
    })
    passCollection.addEventListener('dblclick',(event)=>{
        const parentNodeofDiv=event.target.parentNode;
        nonTierImgSection.appendChild(parentNodeofDiv);
        // here due to some event delegation and propogation control reach to child which is img but we want to div so therefore we access parentNode.
    })
}
function setUpDropZone(dropArea)
{
    dropArea.addEventListener('dragover',(event)=>{
        event.preventDefault();
    })

    dropArea.addEventListener('drop',function (){
        if(this !== currentDraggedItem.parentNode) {
            this.appendChild(currentDraggedItem);
        }
    })
}


