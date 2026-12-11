import express from 'express'
import conexao from './config/db.js'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

app.get('/registros', async (req, res) => {
    const { atividade } = req.query

    try {
        if (atividade) {
            const sql = 'select * from tbregistrosdiarios where atividade like ?'
            const [linhas] = await conexao.query(sql, [`%${atividade}%`])

            if (linhas.length === 0) {
                return res.status(404).json({
                    mensagem: 'nenhuma atividade encontrada.'
                })
            }
            return res.json(linhas)
        }
        //buscar por todas as atividade
        const [linhas] = await conexao.query('select * from tbregistrosdiarios')
        res.json(linhas)
    } catch (error) {
        res.status(500).json({
            mensagem: 'erro ao buscar as atividade no banco de dados'
        })
    }
})

//busca por codigo
app.get('/registros/:codReg', async (req, res) => {
    const { codReg } = req.params

    try {
        const [linhas] = await conexao.query('select * from tbregistrosdiarios where codReg = ?', [codReg])
        if (linhas.length === 0) {
            return res.status(404).json({
                mensagem: 'Registro diário não encontrado.'
            })

        }
        res.json(linhas[0])
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar registros diário no banco de dados.'
        })
    }
})

//incerindo atividade nos registros diarios
app.post('/registros', async (req, res) => {
    const { atividade, status_atv } = req.body

    try {
        const sql = 'insert into tbregistrosdiarios(atividade,status_atv) values(?, ?)'
        const [resultado] = await conexao.query(sql, [atividade, status_atv])

        res.status(201).json({
            mensagem: 'Registro cadastrado com sucesso.',
            registro: {
                codReg: resultado.insertId, atividade, status_atv
            }
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao cadastrar registros diários.'
        })
    }
})

//Alterar os registros diarios
app.put('/registros/:codReg', async (req, res) => {
    const { codReg } = req.params
    const { atividade, status_atv } = req.body

    try {
        const sql = 'update tbRegistrosDiarios set atividade=?, status_atv=? where codReg=?'
        const [resultado] = await conexao.query(sql, [atividade, status_atv, codReg])

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Registro diário não encontrado para ser alterado.'
            })
        }
        res.json({
            mensagem: 'Registro diários alterado com sucesso.',
            registro: {
                codReg: Number(codReg),
                atividade,
                status_atv
            }
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao alterar os registros diários.'
        })
    }

})
//Apaga os registros diários por codigo
app.delete('/registros/:codReg', async (req, res) => {
    const { codReg } = req.params

    try {
        const sql = 'delete from tbRegistrosDiarios where codReg=?'
        const [resultado] = await conexao.query(sql, [codReg])

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Registro diário não encontrado para exclusão.'
            })

        }
        res.json({
            mensagem: 'Registro diários excluido com sucesso.'
        })
    } catch (error) {
        res.json({
            mensagem: 'Erro ao deletar os registros diários.'
        })
    }
})


app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})