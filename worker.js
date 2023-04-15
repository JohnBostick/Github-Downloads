let urlarray = document.URL.substring(document.URL.indexOf(".com/")+5).split("/");

function tagupdate(element) {
    try {
        let container = element.parentElement.parentElement.parentElement;
        let assets = Array.from(container.parentElement.childNodes[3].childNodes[1].childNodes[3].getElementsByTagName("details")[0].childNodes[3].getElementsByTagName("li"));
        assets.pop();
        assets.pop();
        let tag = container.childNodes[5].childNodes[1].childNodes[1].childNodes[3].innerHTML.replace(/\s/g, '');
        fetch(`https://api.github.com/repos/${urlarray[0]}/${urlarray[1]}/releases/tags/${tag}`).then(response => response.json()).then(async data => {
        let totaldown = 0;
        let downperasset = new Map();
        await data.assets.forEach(asset => {
            totaldown += asset.download_count;
            downperasset.set(asset.name, asset.download_count);
        });
        assets.forEach(asset => {
            
            let temp = asset.getElementsByTagName("span")[1].innerHTML;
            let name = asset.getElementsByTagName("span")[0].innerHTML;
            
            asset.getElementsByTagName("span")[1].innerHTML = `
            <div style="margin-right: 5px;" data-view-component="true" class="css-truncate css-truncate-target">
        
            <span class="wb-break-all">
                ${downperasset.get(name)}
            </span>
            <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-tag">
            <path xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" d="M7.47 10.78a.75.75 0 001.06 0l3.75-3.75a.75.75 0 00-1.06-1.06L8.75 8.44V1.75a.75.75 0 00-1.5 0v6.69L4.78 5.97a.75.75 0 00-1.06 1.06l3.75 3.75zM3.75 13a.75.75 0 000 1.5h8.5a.75.75 0 000-1.5h-8.5z"></path></svg>
            </div> ${temp}`;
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
});
    } catch (error) {
        
    }
    
}

if(document.URL.match(/^https?:\/\/(www\.)?github\.com\/.*\/.*\/releases/)) {
    if(document.URL.match(/^https?:\/\/(www\.)?github\.com\/.*\/.*\/releases\/tag\/.*/)) {
        fetch(`https://api.github.com/repos/${urlarray[0]}/${urlarray[1]}/releases/tags/${urlarray[4]}`).then(response => response.json()).then(async data => { 
            let totaldown = 0;
            let downperasset = new Map();
            await data.assets.forEach(asset => {
                totaldown += asset.download_count;
                downperasset.set(asset.name, asset.download_count);
            });

            let updatetag = document.getElementsByClassName("Box-body")[0].childNodes[5].childNodes[1];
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
            assets.pop();
            assets.pop();
            assets.forEach(asset => {
                
                let temp = asset.getElementsByTagName("span")[1].innerHTML;
                let name = asset.getElementsByTagName("span")[0].innerHTML;
                
                asset.getElementsByTagName("span")[1].innerHTML = `
                <div style="margin-right: 5px;" data-view-component="true" class="css-truncate css-truncate-target">
            
                <span class="wb-break-all">
                    ${downperasset.get(name)}
                </span>
                <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-tag">
                <path xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" d="M7.47 10.78a.75.75 0 001.06 0l3.75-3.75a.75.75 0 00-1.06-1.06L8.75 8.44V1.75a.75.75 0 00-1.5 0v6.69L4.78 5.97a.75.75 0 00-1.06 1.06l3.75 3.75zM3.75 13a.75.75 0 000 1.5h8.5a.75.75 0 000-1.5h-8.5z"></path></svg>
                </div> ${temp}`;
            });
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
}



