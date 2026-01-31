let count=0;

const countDiv=document.getElementById('count');
const errorDiv=document.getElementById('error');
const clearBtn=document.getElementById('clear');
const incBtn=document.getElementById('inc');
const decBtn=document.getElementById('dec');


incBtn.addEventListener('click',()=>{
    count++;
    errorDiv.style.visibility='hidden';
    updateCount();


});

decBtn.addEventListener('click',()=>{
    if(count===0){
        errorDiv.style.visibility='visible';
    }else{
        count--;
        errorDiv.style.visibility='hidden';
    }
    updateCount();
});

clearBtn.addEventListener('click',()=>{
    count=0;
    
    updateCount();
});

function updateCount(){
    countDiv.innerHTML=`Your Count is : ${count}`;
    if(count===0){
        clearBtn.style.visibility='hidden';
    }
    else{
        clearBtn.style.visibility='visible';
    }
    
}