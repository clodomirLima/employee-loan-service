const { Sequelize, Model, DataTypes } = require('sequelize');

class CondicaoEscolhida extends Model {
  static init(sequelize) {
    super.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        valorSolicitado: {
          type: DataTypes.DECIMAL(10, 2),
          field: "valor_solicitado",
          allowNull: false,
        },
        cpf: {
          type: DataTypes.STRING(14),
          allowNull: false,
        },
        uf: {
          type: DataTypes.CHAR(2),
          allowNull: false,
        },
        data_criacao: {
          type: DataTypes.DATE,
          defaultValue: Sequelize.NOW,
        },
      },
      {
        sequelize,
        modelName: 'condicao_escolhida',
        freezeTableName: true,
        timestamps: false,
      }
    );

    return this;
  }
}

module.exports = CondicaoEscolhida;
