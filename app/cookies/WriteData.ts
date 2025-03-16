
export  function SaveCompanyData(title:string,logoUrl:string){
    localStorage.setItem('softcode_company_title',title);
    localStorage.setItem('softcode_company_logo',logoUrl);


}