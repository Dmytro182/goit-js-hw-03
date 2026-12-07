function slugify(title) {                                 
  const lowercaseTitle = title.toLowerCase();             
  const words = lowercaseTitle.split(" ");                
  const slug = words.join("-");                           
                                                          
                                                          
  return slug;                                            
}                                                         
                                                          
                                                          
console.log(slugify("Arrays for beginners"));             
console.log(slugify("English for developers"));           
console.log(slugify("Ten secrets of JavaScript"));        
console.log(slugify("How to become a better programmer"));