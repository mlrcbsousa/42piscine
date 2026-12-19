#include "../driver.h"

void	ft_is_negative(int n);

int	main(int argc, char **argv)
{
	INPUTS("-1", "0", "1", "-2147483648", "2147483647");
	for (int i = 0; i < n_in; i++)
	{
		printf("%s -> ", in[i]);
		ft_is_negative(atoi(in[i]));
		printf("\n");
	}
	return (0);
}
