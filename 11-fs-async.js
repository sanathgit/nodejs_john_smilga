const {readFile, writeFile} =require("fs")


readFile("./content/first.txt","utf8",(error,result)=>{
    if(error)
    {
        console.log("Reading first file",error)
        return
    }

    const firstFileContent = result
    readFile("./content/second.txt","utf8",(error,result)=>{
        if(error)
        {
            console.log("Reading second file",error)
            return
        }
        const secondFileContent = result
        writeFile('./content/result-async.txt',`Here is the result ${firstFileContent}---- ${secondFileContent}`,(error,result)=>{
            if(error)
            {
                console.log("Writing",error)
                return
            }
            console.log(result)
        })
    })
})