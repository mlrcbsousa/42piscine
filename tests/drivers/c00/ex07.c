#include "../driver.h"

void	ft_putnbr(int nb);

int	main(int argc, char **argv)
{
	INPUTS("0", "42", "-42", "7", "-2147483648", "2147483647");
	for (int i = 0; i < n_in; i++)
	{
		printf("%-12d -> ", atoi(in[i]));
		ft_putnbr(atoi(in[i]));
		printf("\n");
	}
	return (0);
}
