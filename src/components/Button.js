import styled from 'styled-components';

export const Button = styled.button`
background-color: #fff;
color: black;
border: none;
padding: 12px 12px;
border-radius: 20px;

&:hover {
background-color: black;
box-shadow: 10px 10px 10px 0 rgba(6, 5, 5, 0.75);
color: white;
}

`

export const ButtonLotery = styled(Button)`
position: relative;
overflow: hidden;

`