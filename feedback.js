

const InputEl = document.querySelector('#feedbackId');
const ButtonEl = document.querySelector('#feedbackButtonId');
const ContainerEl = document.querySelector('#feedbackContainerId');

    ButtonEl.addEventListener('click', ev => {
        const inputText = InputEl.value;
        try {
            if (5 < inputText.length && inputText.length < 10) {
                const newFeedback_Li = document.createElement('li');
                const newFeedback_P = document.createElement('p');
                newFeedback_P.className = "newFeedback";
                newFeedback_P.textContent = inputText;
                InputEl.value = '';
                newFeedback_Li.appendChild(newFeedback_P);
                ContainerEl.appendChild(newFeedback_Li); 
            }
            else if (5 > inputText.length){
                throw new Error("Отзыв слишком короткий");
            }
            else if (10 < inputText.length){
                throw new Error("Отзыв слишком длинный");
            }
        } catch (error) {
            alert(error.message);
        }
    })
         
  
        




    
