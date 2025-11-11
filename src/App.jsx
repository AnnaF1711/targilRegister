import {useState} from "react";


function App() {
    const [name, setName] = useState("");
    const [error, setError] = useState(null);
    const [isRegistered, setIsRegistered] = useState(false);
    const handleNameChange = (e) => {
        const newName = e.target.value;
        if (isRegistered) {
            setIsRegistered(false);
        }

        // שלב א': עדכון המצב עם הערך החדש
        setName(newName);

        // שלב ב': ⬅️ בדיקת התנאי והפעלת לוגיקת השגיאה!
        // זו הדרך הנכונה לעשות זאת: בתוך פונקציית לוגיקה שמפעילה שינויי מצב.
        if (newName.length === 0) {
            setError("username cannot be empty");
        }else{
            setError(null);
        }
    }
    const handleSubmit = () => {

        const isValid = name.length > 0 && error === null;

        if (isValid) {
            // ✅ הצלחה: הפעלת מצב ההרשמה
            setIsRegistered(true);
        } else {
            // אם יש שגיאה או שהשדה ריק, נוודא שהשגיאה מוגדרת
            if (name.length === 0) {
                setError("אנא מלא את השדה לפני ההרשמה.");
            }
            setIsRegistered(false);
        }
    };
    const isButtonDisabled = !!error || name.length === 0;//קונסט בוליאני שבודק אם השדה ריק או אם יש שגיאה
        return (
            <div className="App">
                <h1>Registration:</h1>
                <div>
                    username:
                    <input
                        value={name}
                        onChange={handleNameChange}
                    />
                    <br/>
                    {error}
                </div>


                <button
                    onClick={handleSubmit}
                    disabled={isButtonDisabled}//הקונסט יחסום את הכפתור אם true
                > submit
                </button>
                {isRegistered && (
                    <div style={{ color: 'green', fontWeight: 'bold' }}>
                        נרשמת בהצלחה!
                    </div>
                )}
            </div>

        );
    }


export default App;
