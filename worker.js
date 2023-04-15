
function tagupdate(element) {
    let urlarray = document.URL.substring(document.URL.indexOf(".com/")+5).split("/");

    try {
        let container = element.parentElement.parentElement.parentElement;
        let assets = Array.from(container.parentElement.childNodes[3].childNodes[1].childNodes[3].getElementsByTagName("details")[0].childNodes[3].getElementsByTagName("li"));
        assets.pop();
        assets.pop();
        let tag = container.childNodes[5].childNodes[1].childNodes[1].childNodes[3].innerHTML.replace(/\s/g, '');
        fetch(`https://api.github.com/repos/${urlarray[0]}/${urlarray[1]}/releases`).then(response => response.json()).then(async res => {
            let data = res.filter(release => release.tag_name == tag);
            let totaldown = 0;
            let downperasset = new Map();
            await data[0].assets.forEach(asset => {
                totaldown += asset.download_count;
                downperasset.set(asset.name, asset.download_count);
            });
            
            element.parentElement.parentElement.innerHTML = `
            ${element.parentElement.parentElement.innerHTML}
            <div class="mr-3 mr-md-0 d-flex" style="position: relative; top: 1px;" data-pjax="#repo-content-pjax-container">
            <a style="cursor: pointer;" class="Link--muted">
            
            <div data-view-component="true" class="css-truncate css-truncate-target">
            <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-tag">
            <path xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" d="M7.47 10.78a.75.75 0 001.06 0l3.75-3.75a.75.75 0 00-1.06-1.06L8.75 8.44V1.75a.75.75 0 00-1.5 0v6.69L4.78 5.97a.75.75 0 00-1.06 1.06l3.75 3.75zM3.75 13a.75.75 0 000 1.5h8.5a.75.75 0 000-1.5h-8.5z"/></svg>
            <span class="ml-1 wb-break-all">
                ${totaldown}
            </span>
            </div>
            
            </a>   
            </div> 
            
            `

            let assets = Array.from(container.parentElement.getElementsByClassName("Box-footer")[0].getElementsByTagName("details")[0].getElementsByTagName("li"));
            let assetsinterval = setInterval(() => {
                assets = Array.from(container.parentElement.getElementsByClassName("Box-footer")[0].getElementsByTagName("details")[0].getElementsByTagName("li"));
                if(assets.length > 0) {
                    clearInterval(assetsinterval);
                    assets.pop();
                    assets.pop();
                    
                    for(let i = 0; i < assets.length; i++) {
                        console.log(`Setting Download Count for ${assets[i].getElementsByTagName("span")[0].innerHTML}`);
                        let asset = assets[i];
                        let temp = asset.getElementsByTagName("span")[3].innerHTML;
                        let name = asset.getElementsByTagName("span")[0].innerHTML;
                        
                        asset.getElementsByTagName("span")[3].innerHTML = `
                        <div style="margin-right: 5px;" data-view-component="true" class="css-truncate css-truncate-target">
                    
                        <span class="wb-break-all">
                            ${downperasset.get(name)}
                        </span>
                        <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-tag">
                        <path xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" d="M7.47 10.78a.75.75 0 001.06 0l3.75-3.75a.75.75 0 00-1.06-1.06L8.75 8.44V1.75a.75.75 0 00-1.5 0v6.69L4.78 5.97a.75.75 0 00-1.06 1.06l3.75 3.75zM3.75 13a.75.75 0 000 1.5h8.5a.75.75 0 000-1.5h-8.5z"></path></svg>
                        </div> ${temp}`;
                    }
                }
            }, 500);
        });
    } catch (error) {
        console.log(error);
    }
    
}

function runmatch () {
    let urlarray = document.URL.substring(document.URL.indexOf(".com/")+5).split("/");
    if(document.URL.match(/^https?:\/\/(www\.)?github\.com\/.*\/.*\/releases/)) {
        if(document.URL.match(/^https?:\/\/(www\.)?github\.com\/.*\/.*\/releases\/tag\/.*/)) {
            console.log("Getting Download Count for " + urlarray[4]);
            ///tags/${urlarray[4]}
            fetch(`https://api.github.com/repos/${urlarray[0]}/${urlarray[1]}/releases`).then(response => response.json()).then(async res => { 
                let data = res.filter(release => release.tag_name == urlarray[4]);
                let totaldown = 0;
                let downperasset = new Map();
                await data[0].assets.forEach(asset => {
                    totaldown += asset.download_count;
                    downperasset.set(asset.name, asset.download_count);
                });
                let updatetag = document.getElementsByClassName("Box-body")[0].childNodes[3].childNodes[1];
                updatetag.innerHTML = `
                ${updatetag.innerHTML}
                <div class="mr-4 mb-2">
                <a style="cursor: pointer;" data-view-component="true" class="Link--muted">
    
                <span data-view-component="true" class="css-truncate css-truncate-target">
                <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-tag">
                <path xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" d="M7.47 10.78a.75.75 0 001.06 0l3.75-3.75a.75.75 0 00-1.06-1.06L8.75 8.44V1.75a.75.75 0 00-1.5 0v6.69L4.78 5.97a.75.75 0 00-1.06 1.06l3.75 3.75zM3.75 13a.75.75 0 000 1.5h8.5a.75.75 0 000-1.5h-8.5z"></path></svg>
                <span class="ml-1">
                    ${totaldown}
                </span>
                </span>
                
                </a>
                </div>
                `;
                

                let assets = Array.from(document.getElementsByClassName("Box-footer")[0].getElementsByTagName("details")[0].getElementsByTagName("li"));
                let assetsinterval = setInterval(() => {
                    assets = Array.from(document.getElementsByClassName("Box-footer")[0].getElementsByTagName("details")[0].getElementsByTagName("li"));
                    if(assets.length > 0) {
                        clearInterval(assetsinterval);
                        assets.pop();
                        assets.pop();
                        
                        for(let i = 0; i < assets.length; i++) {
                            console.log(`Setting Download Count for ${assets[i].getElementsByTagName("span")[0].innerHTML}`);
                            let asset = assets[i];
                            let temp = asset.getElementsByTagName("span")[3].innerHTML;
                            let name = asset.getElementsByTagName("span")[0].innerHTML;
                            
                            asset.getElementsByTagName("span")[3].innerHTML = `
                            <div style="margin-right: 5px;" data-view-component="true" class="css-truncate css-truncate-target">
                        
                            <span class="wb-break-all">
                                ${downperasset.get(name)}
                            </span>
                            <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-tag">
                            <path xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" d="M7.47 10.78a.75.75 0 001.06 0l3.75-3.75a.75.75 0 00-1.06-1.06L8.75 8.44V1.75a.75.75 0 00-1.5 0v6.69L4.78 5.97a.75.75 0 00-1.06 1.06l3.75 3.75zM3.75 13a.75.75 0 000 1.5h8.5a.75.75 0 000-1.5h-8.5z"></path></svg>
                            </div> ${temp}`;
                        }
                    }
                }, 500);
                
                
                
                
            
            });
        } else {
            urlarray.pop();
            tagarray = Array.from(document.getElementsByTagName('code'));
            
            tagarray.forEach(async element => {
                if(element.parentElement.tagName == "A"){
                    await tagupdate(element);
                }
            });
        }
    } else if(document.URL.match(/^https?:\/\/(www\.)?github\.com\/.*\/.*/)) {
        console.log("Getting Download Count for " + urlarray[1]);
        fetch(`https://api.github.com/repos/${urlarray[0]}/${urlarray[1]}/releases`).then(response => response.json()).then(async res => { 
            let totaldown = 0;
            await res.forEach(release => {
                release.assets.forEach(asset => {
                    totaldown += asset.download_count;
                });
            });
            let updatearr = document.getElementsByClassName("BorderGrid-row hide-sm hide-md")[0].childNodes[1].childNodes
            let updatetag = updatearr[updatearr.length - 2];
            if(totaldown <= 100) totaldown = `${totaldown} downloads`;
            updatetag.innerHTML = `
            <div class="mt-2 mb-2">
                <a style="cursor: pointer;" class="Link--muted">
                    <div data-view-component="true" class="css-truncate css-truncate-target">
                        <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-tag">
                        <path xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" d="M7.47 10.78a.75.75 0 001.06 0l3.75-3.75a.75.75 0 00-1.06-1.06L8.75 8.44V1.75a.75.75 0 00-1.5 0v6.69L4.78 5.97a.75.75 0 00-1.06 1.06l3.75 3.75zM3.75 13a.75.75 0 000 1.5h8.5a.75.75 0 000-1.5h-8.5z"></path></svg>
                            <span class="ml-2 wb-break-all">
                                <strong>${totaldown}</strong>
                            </span>
                    </div>
                </a>
            </div>
            ${updatetag.innerHTML}
                `
        });
    }
}

chrome.runtime.onMessage.addListener(
    function(request, sender, sendResponse) {
      if (request.message === 'gd-url-change') {
        setTimeout(runmatch, 1000);
      }
  });
runmatch();



