import { faker } from "@faker-js/faker";

const Message= ({ text }: {text: string}) => {

    const name = faker.person.fullName();
    return <> 
    <p className='message'>
        {text} - {name}
    </p>
    </>
}
export default Message; 