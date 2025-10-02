import { useForm } from 'react-hook-form';
import './App.css';

function App() {
  const inputForm = useForm({
    defaultValues: {
      inputData: '',
    }
  });

  const outputForm = useForm({
    defaultValues: {
      outputData: '',
    }
  });

  const onSubmit = (data) => {
    try {
      const encoder = new TextEncoder();
      const bytes = encoder.encode(data.inputData);
      const base64 = btoa(String.fromCharCode(...bytes));

      outputForm.setValue('outputData', base64);
    } catch (err) {
      console.error(err);
      outputForm.setValue('outputData', 'Произошла ошибка...');
    }
  };

  return (
    <main className="container mt-12 mb-20 mx-auto">
      <div className="px-8 space-y-10">
        <h1>Converter to Base64</h1>

        <div className="grid grid-cols-2 gap-x-8">
          <form className="space-y-6" onSubmit={inputForm.handleSubmit(onSubmit)}>
            <textarea
              className="w-full p-4 border border-gray-300 rounded-xl"
              rows={20}
              placeholder="Input data..."
              {...inputForm.register('inputData', { required: true })}
            />
            <button className="bg-indigo-700" type="submit">Конвертировать</button>
          </form>

          <form>
            <textarea
              className="w-full p-4 border border-gray-300 rounded-xl"
              rows={20}
              {...outputForm.register('outputData')}
            />
          </form>
        </div>
      </div>
    </main>
  )
}

export default App
